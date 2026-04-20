const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const prisma = require('../utils/prisma');
const { sendSuccessEmail } = require('../utils/email');

const router = express.Router();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'dummy_key',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret',
});

// --- Security: Rate Limiter (20 checks per minute) ---
const rateLimits = new Map();
const rateLimiter = (req, res, next) => {
    const ip = req.ip || req.connection?.remoteAddress || 'unknown';
    const now = Date.now();
    if (!rateLimits.has(ip)) rateLimits.set(ip, { count: 1, resetAt: now + 60000 });
    else {
        const data = rateLimits.get(ip);
        if (now > data.resetAt) rateLimits.set(ip, { count: 1, resetAt: now + 60000 });
        else {
            if (data.count >= 20) return res.status(429).json({ error: "Too many requests. Please slow down." });
            data.count++;
        }
    }
    next();
};

// Real-time UI Availability Check
router.post('/check-availability', rateLimiter, async (req, res) => {
    try {
        const { event_category, team_name, emails, registration_numbers } = req.body;
        let errors = [];

        if (team_name) {
            const conflictingTeam = await prisma.registration.findFirst({
                where: { 
                    event_category, 
                    payment_status: 'PAID',
                    team_name: { equals: team_name, mode: 'insensitive' }
                }
            });
            if (conflictingTeam) errors.push({ field: 'team_name', value: team_name, message: 'Team Name Taken' });
        }

        if (emails && emails.length > 0) {
            const conflictingEmails = await prisma.participant.findMany({
                where: {
                    email: { in: emails },
                    registration: { event_category, payment_status: 'PAID' }
                },
                select: { email: true }
            });
            conflictingEmails.forEach(c => errors.push({ field: 'email', value: c.email, message: 'Taken' }));
        }

        if (registration_numbers && registration_numbers.length > 0) {
            const conflictingRegs = await prisma.participant.findMany({
                where: {
                    registration_number: { in: registration_numbers },
                    registration: { event_category, payment_status: 'PAID' }
                },
                select: { registration_number: true }
            });
            conflictingRegs.forEach(c => errors.push({ field: 'registration_number', value: c.registration_number, message: 'Taken' }));
        }

        res.json({ available: errors.length === 0, errors });
    } catch (e) {
        console.error("Availability Check Failed:", e);
        res.status(500).json({ error: "Server check failed" });
    }
});

router.post('/initiate', async (req, res) => {
    try {
        const { event_category, team_name, participation_type, members } = req.body;
        
        if (!members || members.length === 0) {
            return res.status(400).json({ error: "Members data required" });
        }
        if (!team_name && participation_type !== 'Solo') {
            return res.status(400).json({ error: "Team Name is required for squads" });
        }

        const fallbackTeamName = team_name || members[0].name;

        // ── Uniqueness Guard: Prevent duplicate registrations per event ──
        const memberEmails = members.map(m => m.email.toLowerCase());
        const memberRegNos = members.map(m => m.registration_number);

        // 1. Check if any PAID registration conflicts
        const conflictingPaid = await prisma.registration.findFirst({
            where: {
                event_category,
                payment_status: 'PAID',
                OR: [
                    { team_name: fallbackTeamName },
                    { participants: { some: { OR: [ { email: { in: memberEmails } }, { registration_number: { in: memberRegNos } } ] } } }
                ]
            },
            include: { participants: true }
        });

        if (conflictingPaid) {
            if (conflictingPaid.team_name.toLowerCase() === fallbackTeamName.toLowerCase()) {
                return res.status(409).json({ error: `Team Name '${fallbackTeamName}' is already taken for this event.` });
            }
            return res.status(409).json({ error: `One or more members (Email/Reg No) are already registered for this event.` });
        }

        // 2. Clear out any PENDING ghost registrations that conflict
        const conflictingPending = await prisma.registration.findMany({
            where: {
                event_category,
                payment_status: 'PENDING',
                OR: [
                    { team_name: fallbackTeamName },
                    { participants: { some: { OR: [ { email: { in: memberEmails } }, { registration_number: { in: memberRegNos } } ] } } }
                ]
            },
            select: { id: true }
        });

        if (conflictingPending.length > 0) {
            const idsToDelete = conflictingPending.map(r => r.id);
            await prisma.participant.deleteMany({ where: { registration_id: { in: idsToDelete } } });
            await prisma.registration.deleteMany({ where: { id: { in: idsToDelete } } });
        }

        // Exact Pricing Rules Override
        let totalAmount = 99;
        const count = members.length;

        if (event_category === 'hackathon') {
            if (count === 1) totalAmount = 99;
            else if (count === 2) totalAmount = 169;
            else if (count === 3) totalAmount = 249;
            else if (count >= 4) totalAmount = 300;
        } else if (event_category === 'idea_pitching') {
            totalAmount = count * 69;
        } else {
            totalAmount = 49;
        }

        const teamCode = `${event_category.substring(0,4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

        const options = {
            amount: totalAmount * 100, // paise
            currency: "INR",
            receipt: teamCode
        };
        const order = await razorpay.orders.create(options);

        // Save DB with PENDING status
        await prisma.registration.create({
            data: {
                event_category,
                unique_team_code: teamCode,
                team_name: fallbackTeamName,
                participation_type,
                total_members: members.length,
                amount_paid: totalAmount,
                payment_status: 'PENDING',
                razorpay_order_id: order.id,
                participants: {
                    create: members.map((m, idx) => ({
                        name: m.name,
                        registration_number: m.registration_number,
                        email: m.email,
                        mobile: m.mobile,
                        is_leader: idx === 0
                    }))
                }
            }
        });

        res.json({
            order_id: order.id,
            amount: order.amount,
            currency: order.currency,
            team_code: teamCode,
            key_id: process.env.RAZORPAY_KEY_ID
        });

    } catch (e) {
        console.error("Initiate error:", e);
        res.status(500).json({ error: "Failed to initiate registration" });
    }
});

router.post('/verify-instant', async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const sign = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'dummy_secret')
            .update(sign.toString())
            .digest("hex");

        if (razorpay_signature === expectedSign) {
            // -- IDEMPOTENCY LOCK: Prevent webhook email race condition --
            const existingReg = await prisma.registration.findUnique({ where: { razorpay_order_id } });
            if (existingReg.payment_status === 'PAID') {
                return res.json({ success: true, message: "Payment already active", team_code: existingReg.unique_team_code });
            }

            const reg = await prisma.registration.update({
                where: { razorpay_order_id },
                data: {
                    payment_status: 'PAID',
                    razorpay_payment_id
                },
                include: { participants: true }
            });

            sendSuccessEmail(reg).catch(console.error);
            return res.json({ success: true, message: "Payment verified successfully", team_code: reg.unique_team_code });
        } else {
            return res.status(400).json({ success: false, error: "Invalid signature" });
        }
    } catch (e) {
        console.error("Verify error:", e);
        res.status(500).json({ error: "Verification failed" });
    }
});

module.exports = router;

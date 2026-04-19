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

const EVENT_PRICING = {
    hackathon: 99,
    debate: 49,
    poster_making: 49,
    idea_pitching: 49
};

router.post('/initiate', async (req, res) => {
    try {
        const { event_category, team_name, participation_type, members } = req.body;
        
        if (!members || members.length === 0) {
            return res.status(400).json({ error: "Members data required" });
        }
        if (!team_name) {
            return res.status(400).json({ error: "Team Name is required for all participation types" });
        }

        // ── Uniqueness Guard: Prevent duplicate registrations per event ──
        const memberEmails = members.map(m => m.email.toLowerCase());
        const memberRegNos = members.map(m => m.registration_number);

        const existingParticipants = await prisma.participant.findMany({
            where: {
                OR: [
                    { email: { in: memberEmails } },
                    { registration_number: { in: memberRegNos } }
                ],
                registration: {
                    event_category: event_category,
                    payment_status: 'PAID'
                }
            },
            include: { registration: true }
        });

        if (existingParticipants.length > 0) {
            const dupes = existingParticipants.map(p => p.email);
            return res.status(409).json({ 
                error: `Already registered for this event: ${[...new Set(dupes)].join(', ')}` 
            });
        }

        const basePrice = EVENT_PRICING[event_category] || 99;
        const totalAmount = participation_type === 'Solo' ? basePrice : basePrice * members.length;

        // Generate unique Team Code
        const teamCode = `${event_category.substring(0,4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const leader = members[0]; 

        // Create razorpay order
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
                team_name: team_name,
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
            const reg = await prisma.registration.update({
                where: { razorpay_order_id },
                data: {
                    payment_status: 'PAID',
                    razorpay_payment_id
                },
                include: { participants: true }
            });

            // Send Emails async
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

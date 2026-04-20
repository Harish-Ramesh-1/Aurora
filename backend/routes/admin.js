const express = require('express');
const prisma = require('../utils/prisma');
const jwt = require('jsonwebtoken');
const { sendSuccessEmail } = require('../utils/email');
const router = express.Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'aurora2026';
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

router.post('/login', (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
        const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '1d' });
        res.json({ token });
    } else {
        res.status(401).json({ error: "Invalid credentials" });
    }
});

const auth = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: "Unauthenticated" });
    try {
        jwt.verify(token, JWT_SECRET);
        next();
    } catch (e) {
        res.status(401).json({ error: "Invalid token" });
    }
};

router.get('/dashboard', auth, async (req, res) => {
    try {
        const { event_category } = req.query; // optional filter
        
        let whereClause = { payment_status: 'PAID' };
        if (event_category && event_category !== 'all') {
            whereClause.event_category = event_category;
        }

        const totalRegistrations = await prisma.registration.count({ where: whereClause });
        const totalRevenueResult = await prisma.registration.aggregate({
            _sum: { amount_paid: true },
            where: whereClause
        });
        
        const registrations = await prisma.registration.findMany({
            where: event_category && event_category !== 'all' ? { event_category } : {},
            include: { participants: true },
            orderBy: { created_at: 'desc' }
        });
        
        res.json({
            stats: {
                totalRegistrations,
                totalRevenue: totalRevenueResult._sum.amount_paid || 0,
            },
            registrations
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
});

router.delete('/clear-pending', auth, async (req, res) => {
    try {
        const pendingRegs = await prisma.registration.findMany({ where: { payment_status: 'PENDING' }});
        const pendingIds = pendingRegs.map(r => r.id);
        
        await prisma.participant.deleteMany({
            where: { registration_id: { in: pendingIds } }
        });
        await prisma.registration.deleteMany({
            where: { id: { in: pendingIds } }
        });

        res.json({ success: true, message: "Cleared all pending registrations" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to clear pending tasks" });
    }
});

router.delete('/registration/:id', auth, async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.participant.deleteMany({ where: { registration_id: id } });
        await prisma.registration.delete({ where: { id } });
        res.json({ success: true, message: "Registration deleted successfully" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to delete" });
    }
});

router.post('/resend-qr/:id', auth, async (req, res) => {
    try {
        const { id } = req.params;
        const reg = await prisma.registration.findUnique({ where: { id }, include: { participants: true } });
        if (!reg || reg.payment_status !== 'PAID') {
            return res.status(400).json({ error: "Invalid or unpaid registration" });
        }
        await sendSuccessEmail(reg);
        res.json({ success: true, message: "QR Ticket physically resent" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to resend" });
    }
});

module.exports = router;

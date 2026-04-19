const express = require('express');
const crypto = require('crypto');
const prisma = require('../utils/prisma');
const { sendSuccessEmail } = require('../utils/email');
const bodyParser = require('body-parser');

const router = express.Router();

const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || 'dummy_webhook_secret';

router.post('/razorpay', bodyParser.raw({ type: 'application/json' }), async (req, res) => {
    const signature = req.headers['x-razorpay-signature'];

    try {
        const expectedSignature = crypto.createHmac('sha256', webhookSecret)
            .update(req.body)
            .digest('hex');

        if (expectedSignature === signature) {
            const payload = JSON.parse(req.body);
            const eventInfo = payload.event;

            if (eventInfo === 'payment.captured' || eventInfo === 'order.paid') {
                const payment = payload.payload.payment.entity;
                const orderId = payment.order_id;

                const reg = await prisma.registration.findUnique({ where: { razorpay_order_id: orderId }, include: { participants: true }});
                if (reg && reg.payment_status === 'PENDING') {
                    const updatedReg = await prisma.registration.update({
                        where: { razorpay_order_id: orderId },
                        data: {
                            payment_status: 'PAID',
                            razorpay_payment_id: payment.id
                        },
                        include: { participants: true }
                    });
                    sendSuccessEmail(updatedReg).catch(console.error);
                }
            }
            res.json({ status: 'ok' });
        } else {
            res.status(400).send('Invalid signature');
        }
    } catch (error) {
        console.error('Webhook Error:', error);
        res.status(500).send('Server Error');
    }
});

module.exports = router;

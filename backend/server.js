const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const prisma = require('./utils/prisma');

const app = express();
app.use(cors());

// Webhook route must use raw body parser before express.json()
app.use('/api/webhook', require('./routes/webhook'));

app.use(express.json());

app.use('/api/payment', require('./routes/payment'));
app.use('/api/admin', require('./routes/admin'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
    console.log(`Server listening on port ${PORT}`);
    try {
        await prisma.$connect();
        console.log("✅ Database Connection Established Successfully!");
    } catch (error) {
        console.error("❌ Database Connection FAILED:");
        console.error(error.message);
    }
});

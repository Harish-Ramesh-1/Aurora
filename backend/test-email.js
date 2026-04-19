require('dotenv').config();
const { sendSuccessEmail } = require('./utils/email');

console.log("Loading Email User:", process.env.EMAIL_USER);
console.log("Loading Email Pass length:", process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 0);

const testRegistration = {
    event_category: "Hackathon",
    team_name: "Aurora Admin Test",
    unique_team_code: "HACK-TEST-0000",
    amount_paid: 99,
    participants: [
        // Sends the test email right back to the admin email to verify receipt
        { name: "Admin Lead", email: process.env.EMAIL_USER, is_leader: true }
    ]
};

sendSuccessEmail(testRegistration)
    .then(() => {
        console.log("SUCCESS: The test email was successfully dispatched by Google!")
    })
    .catch(err => {
        console.error("FAILED to send email:");
        console.error(err);
    });

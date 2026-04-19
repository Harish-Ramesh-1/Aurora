const nodemailer = require('nodemailer');

exports.sendSuccessEmail = async (registration) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log("Email provider not configured. Skipping email sent to: ", registration.unique_team_code);
        return;
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail', 
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const leader = registration.participants.find(p => p.is_leader);
    if (!leader) return;

    const mailOptions = {
        from: `"Aurora 26 Registrations" <${process.env.EMAIL_USER}>`,
        to: leader.email,
        subject: `Registration Confirmed: ${registration.unique_team_code}`,
        html: `
            <h2>Registration Successful</h2>
            <p>Hi ${leader.name},</p>
            <p>Your registration for <b>${registration.event_category}</b> is confirmed!</p>
            <p><b>Team Name:</b> ${registration.team_name}</p>
            <p><b>Team Code:</b> ${registration.unique_team_code}</p>
            <p><b>Amount Paid:</b> ₹${registration.amount_paid}</p>
            <p>Keep this code safe. We will contact you soon with further details.</p>
        `
    };

    await transporter.sendMail(mailOptions);
};

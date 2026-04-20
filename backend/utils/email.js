const nodemailer = require('nodemailer');
const QRCode = require('qrcode');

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

    // ── Build QR Payload ──
    const memberNames = registration.participants.map(p => p.name).join(', ');
    const qrDataText = `Aurora '26 Registration
Event: ${registration.event_category.toUpperCase()}
Team Name: ${registration.team_name}
Team Code: ${registration.unique_team_code}
Members (${registration.total_members}): ${memberNames}
Payment Status: ${registration.payment_status}`;

    let qrDataURI = null;
    try {
        qrDataURI = await QRCode.toDataURL(qrDataText, {
            errorCorrectionLevel: 'H',
            margin: 2,
            width: 300
        });
    } catch (e) {
        console.error("Failed to generate QR code:", e);
    }

    const mailOptions = {
        from: `"Aurora 26 Registrations" <${process.env.EMAIL_USER}>`,
        to: leader.email,
        subject: `Gate Pass & Registration Confirmed: ${registration.unique_team_code}`,
        html: `
            <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: auto; padding: 0; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; background: #ffffff;">
                <div style="background: linear-gradient(135deg, #162E93 0%, #2F2FE4 100%); padding: 30px 20px; text-align: center;">
                    <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 0.5px;">Registration Confirmed</h1>
                    <p style="color: #c8e6ff; margin: 8px 0 0 0; font-size: 14px;">Welcome to Aurora '26, <b>${leader.name}</b>!</p>
                </div>

                <div style="padding: 30px;">
                    <p style="margin: 0 0 20px 0; color: #334155; line-height: 1.6;">
                        Your registration for <b>${registration.event_category.toUpperCase()}</b> is fully verified and locked in!
                    </p>
                    
                    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 30px;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 8px 0; color: #64748b; font-size: 13px; font-weight: 600; width: 40%;">Team Name</td>
                                <td style="padding: 8px 0; color: #0f172a; font-size: 14px; font-weight: 700; text-align: right;">${registration.team_name}</td>
                            </tr>
                            <tr><td colspan="2" style="border-bottom: 1px solid #e2e8f0;"></td></tr>
                            <tr>
                                <td style="padding: 12px 0 8px 0; color: #64748b; font-size: 13px; font-weight: 600;">Unique Code</td>
                                <td style="padding: 12px 0 8px 0; color: #2563eb; font-size: 15px; font-weight: 900; letter-spacing: 1px; text-align: right;">${registration.unique_team_code}</td>
                            </tr>
                            <tr><td colspan="2" style="border-bottom: 1px solid #e2e8f0;"></td></tr>
                            <tr>
                                <td style="padding: 12px 0 8px 0; color: #64748b; font-size: 13px; font-weight: 600;">Amount Paid</td>
                                <td style="padding: 12px 0 8px 0; color: #0f172a; font-size: 14px; font-weight: 700; text-align: right;">₹${registration.amount_paid}</td>
                            </tr>
                            <tr><td colspan="2" style="border-bottom: 1px solid #e2e8f0;"></td></tr>
                            <tr>
                                <td style="padding: 12px 0 0 0; color: #64748b; font-size: 13px; font-weight: 600;">Team Roster</td>
                                <td style="padding: 12px 0 0 0; color: #0f172a; font-size: 13px; text-align: right;">${memberNames}</td>
                            </tr>
                        </table>
                    </div>

                    ${qrDataURI ? `
                    <div style="text-align: center; background: #ffffff; border: 2px dashed #cbd5e1; border-radius: 16px; padding: 24px; margin-top: 10px;">
                        <h3 style="margin: 0 0 10px 0; color: #0f172a; font-size: 16px;">Mandatory Gate Pass</h3>
                        <p style="margin: 0 0 20px 0; color: #64748b; font-size: 12px;">Display this Digital QR when entering the venue.</p>
                        <img src="cid:ticketQrCode" alt="Secure QR Ticket" style="width: 220px; height: 220px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);" />
                    </div>
                    ` : ''}
                </div>

                <div style="background: #f1f5f9; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
                    <p style="margin: 0; font-size: 12px; color: #64748b; font-weight: 500;">
                        Looking forward to seeing your brilliance in action.<br/>
                        <b>Aurora '26 Operations</b>
                    </p>
                </div>
            </div>
        `
    };

    if (qrDataURI) {
        mailOptions.attachments = [
            {
                filename: 'Aurora-GatePass.png',
                path: qrDataURI, 
                cid: 'ticketQrCode' // Used dynamically in HTML image SRC
            }
        ];
    }

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Gate Pass email efficiently dispatched to ${leader.email}`);
    } catch (e) {
        console.error("Nodemailer routing exception:", e);
    }
};

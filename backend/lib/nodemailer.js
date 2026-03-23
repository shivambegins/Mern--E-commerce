import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Create a reusable transporter using provided credentials, or fallback to Ethereal
let transporter;

const getTransporter = async () => {
	if (transporter) return transporter;

	if (process.env.MAIL_HOST) {
		transporter = nodemailer.createTransport({
			host: process.env.MAIL_HOST,
			port: process.env.MAIL_PORT || 587,
			secure: process.env.MAIL_SECURE === "true",
			auth: {
				user: process.env.MAIL_USER,
				pass: process.env.MAIL_PASS,
			},
		});
	} else {
		// Generate an ethereal test account automatically
		const testAccount = await nodemailer.createTestAccount();
		transporter = nodemailer.createTransport({
			host: "smtp.ethereal.email",
			port: 587,
			secure: false,
			auth: {
				user: testAccount.user,
				pass: testAccount.pass,
			},
		});
		console.log("Using Ethereal Email for testing (No SMTP credentials provided in .env)");
	}
	return transporter;
};

export const sendOTP = async (email, otp) => {
	try {
		const mailTransporter = await getTransporter();
		const info = await mailTransporter.sendMail({
			from: `"E-Commerce App" <${process.env.MAIL_USER || "noreply@ecommerce.example.com"}>`,
			to: email,
			subject: "Your Sign Up Verification Code",
			text: `Your verification code is: ${otp}. It will expire in 15 minutes.`,
			html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; text-align: center;">
                <h2>Welcome to our E-Commerce Store!</h2>
                <p>Use the following code to verify your sign up:</p>
                <div style="background-color: #f4f4f4; padding: 10px; font-size: 24px; font-weight: bold; letter-spacing: 5px; margin: 20px 0;">
                    ${otp}
                </div>
                <p>This code will expire in 15 minutes.</p>
                <p>If you didn't request this, please ignore this email.</p>
            </div>
            `,
		});

		console.log("Message sent: %s", info.messageId);
        // If we are using Ethereal, log the preview URL so the user can click it!
        if (!process.env.MAIL_HOST) {
            console.log("\n============================================");
            console.log("💌 VIEW YOUR OTP EMAIL HERE:");
            console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
            console.log("============================================\n");
        }
		return true;
	} catch (error) {
		console.error("Error sending OTP email:", error);
		throw new Error("Failed to send OTP email");
	}
};

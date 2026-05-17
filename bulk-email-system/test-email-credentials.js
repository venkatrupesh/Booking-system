const nodemailer = require("nodemailer");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "backend", ".env") });

console.log("Testing email credentials...\n");
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "***" + process.env.EMAIL_PASS.slice(-4) : "NOT FOUND");
console.log();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

async function testEmail() {
  try {
    console.log("🔍 Verifying SMTP connection...");
    await transporter.verify();
    console.log("✅ SMTP connection successful!\n");

    console.log("📧 Sending test email...");
    const info = await transporter.sendMail({
      from: `"Test System" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: "Test Email - OTP System",
      text: "If you received this, your email system is working correctly!",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>✅ Email System Working!</h2>
          <p>Your OTP email system is configured correctly.</p>
          <p><strong>Test OTP:</strong> 123456</p>
        </div>
      `,
    });

    console.log("✅ Test email sent successfully!");
    console.log("Message ID:", info.messageId);
    console.log("\n✨ Your email system is ready to send OTPs!");
    
  } catch (error) {
    console.error("❌ Error:", error.message);
    console.log("\n🔧 Troubleshooting:");
    console.log("1. Check if EMAIL_USER and EMAIL_PASS are set in backend/.env");
    console.log("2. Make sure EMAIL_PASS is a Gmail App Password (not regular password)");
    console.log("3. Enable 2-Step Verification in Gmail");
    console.log("4. Generate App Password: https://myaccount.google.com/apppasswords");
  }
}

testEmail();

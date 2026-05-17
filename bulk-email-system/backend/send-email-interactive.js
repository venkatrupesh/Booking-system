const readline = require("readline");
const nodemailer = require("nodemailer");
require("dotenv").config();

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Nodemailer transporter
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

console.log("\n📧 Interactive Email Sender");
console.log("=".repeat(60));
console.log(`From: ${process.env.EMAIL_USER}`);
console.log("=".repeat(60) + "\n");

// Ask for email details
rl.question("📧 To (recipient email): ", (to) => {
  rl.question("📋 Subject: ", (subject) => {
    rl.question("💬 Message: ", async (message) => {
      console.log("\n" + "=".repeat(60));
      console.log("📨 Sending Email...");
      console.log("=".repeat(60));
      console.log(`👤 From: ${process.env.EMAIL_USER}`);
      console.log(`📧 To: ${to}`);
      console.log(`📋 Subject: ${subject}`);
      console.log(`💬 Message: ${message}`);
      console.log("=".repeat(60) + "\n");

      try {
        await transporter.sendMail({
          from: `"College Committee" <${process.env.EMAIL_USER}>`,
          to,
          subject,
          text: message,
          html: `
            <div style="font-family: Arial, sans-serif;">
              <h2>${subject}</h2>
              <p>${message}</p>
              <br/>
              <hr/>
              <p style="font-size:12px;color:gray;">
                This is an automated notification from the committee.
              </p>
            </div>
          `,
        });

        console.log("✅ Email sent successfully!\n");
      } catch (error) {
        console.error("❌ Failed to send email:", error.message);
      }

      rl.close();
    });
  });
});

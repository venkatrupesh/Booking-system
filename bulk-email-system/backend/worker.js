const { Worker } = require("bullmq");
const nodemailer = require("nodemailer");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

/**
 * Nodemailer transporter (Gmail SMTP)
 */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password
  },
  tls: {
    rejectUnauthorized: false, // fixes local cert issues
  },
});

/**
 * Redis connection (BullMQ)
 * IMPORTANT: maxRetriesPerRequest MUST be null
 */
const redisConnection = {
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
};

/**
 * Email Worker
 */
const emailWorker = new Worker(
  "emailQueue",
  async (job) => {
    const { to, subject, message, attachments } = job.data;

    try {
      console.log("\n" + "=".repeat(60));
      console.log(`📨 Sending Email - Job ID: ${job.id}`);
      console.log("=".repeat(60));
      console.log(`📧 To: ${to}`);
      console.log(`📋 Subject: ${subject}`);
      console.log(`💬 Message: ${message}`);
      if (attachments) {
        console.log(`📎 Attachments: ${attachments.length} file(s)`);
      }
      console.log(`👤 From: ${process.env.EMAIL_USER}`);
      console.log("=".repeat(60));

      await transporter.sendMail({
        from: `"BookEase" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        text: message,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #2563eb; color: white; padding: 20px; text-align: center;">
              <h1 style="margin: 0;">🎫 BookEase</h1>
            </div>
            <div style="padding: 30px; background: #f9fafb;">
              <pre style="white-space: pre-wrap; font-family: Arial, sans-serif; line-height: 1.6;">${message}</pre>
            </div>
            <div style="background: #e5e7eb; padding: 15px; text-align: center; font-size: 12px; color: #666;">
              <p>This is an automated email from BookEase.</p>
              <p>For support: support@bookease.com | +91-1800-123-4567</p>
            </div>
          </div>
        `,
        ...(attachments && { attachments })
      });

      console.log(`✅ Email sent successfully to ${to}`);
      console.log("=".repeat(60) + "\n");
    } catch (error) {
      console.error(` Failed to send email to ${to}`, error);
      throw error; // IMPORTANT → allows retry
    }
  },
  {
    connection: redisConnection,
    concurrency: 5, // send 5 emails in parallel
  }
);

/**
 * Worker lifecycle logs
 */
emailWorker.on("completed", (job) => {
  console.log(` Job ${job.id} completed`);
});

emailWorker.on("failed", (job, err) => {
  console.error(` Job ${job.id} failed:`, err.message);
});

emailWorker.on("error", (err) => {
  console.error("❌ Worker error:", err.message);
});

console.log("📬 Email worker is running and waiting for jobs...");
console.log("🔗 Connected to Redis at 127.0.0.1:6379");
console.log("⏳ Listening for jobs in 'emailQueue'...");



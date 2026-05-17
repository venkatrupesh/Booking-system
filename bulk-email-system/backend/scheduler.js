const cron = require("node-cron");
const Campaign = require("./models/Campaign");
const User = require("./models/User");
const emailQueue = require("./queue");
const connectDB = require("./db");
require("dotenv").config();

connectDB();

console.log("📅 Email Scheduler started...\n");

/**
 * Check for scheduled campaigns every minute
 */
cron.schedule("* * * * *", async () => {
  try {
    const now = new Date();
    
    // Find campaigns scheduled for now or past
    const campaigns = await Campaign.find({
      status: "scheduled",
      scheduledAt: { $lte: now },
    });

    for (const campaign of campaigns) {
      console.log(`\n🚀 Processing campaign: ${campaign.name}`);
      await sendCampaign(campaign);
    }
  } catch (error) {
    console.error("❌ Scheduler error:", error.message);
  }
});

/**
 * Check for recurring campaigns every hour
 */
cron.schedule("0 * * * *", async () => {
  try {
    const campaigns = await Campaign.find({
      "recurring.enabled": true,
      status: "sent",
    });

    for (const campaign of campaigns) {
      if (shouldSendRecurring(campaign)) {
        console.log(`\n🔄 Sending recurring campaign: ${campaign.name}`);
        await sendCampaign(campaign);
      }
    }
  } catch (error) {
    console.error("❌ Recurring scheduler error:", error.message);
  }
});

/**
 * Send campaign to all recipients
 */
async function sendCampaign(campaign) {
  try {
    const emailSet = new Set();

    // Get recipients from database
    if (campaign.targetAudience.role || campaign.targetAudience.department) {
      const filter = {};
      if (campaign.targetAudience.role) filter.role = campaign.targetAudience.role;
      if (campaign.targetAudience.department) filter.department = campaign.targetAudience.department;

      const users = await User.find(filter);
      users.forEach(user => emailSet.add(user.email));
    }

    // Add custom emails
    if (campaign.targetAudience.customEmails) {
      campaign.targetAudience.customEmails.forEach(email => emailSet.add(email));
    }

    if (emailSet.size === 0) {
      console.log("⚠️  No recipients found");
      campaign.status = "failed";
      await campaign.save();
      return;
    }

    // Queue all emails
    let queued = 0;
    for (const email of emailSet) {
      await emailQueue.add("send-email", {
        to: email,
        subject: campaign.subject,
        message: campaign.message,
      });
      queued++;
    }

    // Update campaign status
    campaign.status = "sent";
    campaign.sentCount += queued;
    campaign.lastSentAt = new Date();
    await campaign.save();

    console.log(`✅ Queued ${queued} emails for campaign: ${campaign.name}`);
  } catch (error) {
    console.error(`❌ Failed to send campaign ${campaign.name}:`, error.message);
    campaign.status = "failed";
    await campaign.save();
  }
}

/**
 * Check if recurring campaign should be sent
 */
function shouldSendRecurring(campaign) {
  if (!campaign.lastSentAt) return true;

  const now = new Date();
  const lastSent = new Date(campaign.lastSentAt);
  const hoursSinceLastSent = (now - lastSent) / (1000 * 60 * 60);

  switch (campaign.recurring.frequency) {
    case "daily":
      return hoursSinceLastSent >= 24;
    case "weekly":
      return hoursSinceLastSent >= 168; // 7 days
    case "monthly":
      return hoursSinceLastSent >= 720; // 30 days
    default:
      return false;
  }
}

console.log("⏰ Checking for scheduled campaigns every minute");
console.log("🔄 Checking for recurring campaigns every hour\n");

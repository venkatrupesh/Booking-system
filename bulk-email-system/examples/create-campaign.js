const axios = require('axios');

/**
 * Example 1: Schedule a promotional email for tomorrow 9 AM
 */
async function schedulePromotion() {
  const tomorrow9AM = new Date();
  tomorrow9AM.setDate(tomorrow9AM.getDate() + 1);
  tomorrow9AM.setHours(9, 0, 0, 0);

  const campaign = {
    name: "Summer Sale Promotion",
    subject: "🎉 50% OFF Summer Sale - Limited Time!",
    message: "Don't miss our biggest sale of the year! Get 50% off on all products.",
    targetAudience: {
      role: "customer",
      customEmails: ["customer1@example.com", "customer2@example.com"]
    },
    scheduledAt: tomorrow9AM,
    status: "scheduled"
  };

  try {
    const response = await axios.post('http://localhost:5000/api/campaigns', campaign);
    console.log('✅ Promotion scheduled:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

/**
 * Example 2: Daily reminder at 8 AM
 */
async function createDailyReminder() {
  const campaign = {
    name: "Daily Task Reminder",
    subject: "📋 Your Daily Tasks",
    message: "Good morning! Here are your tasks for today.",
    targetAudience: {
      role: "student",
      department: "IT"
    },
    recurring: {
      enabled: true,
      frequency: "daily",
      time: "08:00"
    },
    status: "scheduled",
    scheduledAt: new Date() // Start immediately
  };

  try {
    const response = await axios.post('http://localhost:5000/api/campaigns', campaign);
    console.log('✅ Daily reminder created:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

/**
 * Example 3: Ticket booking confirmation (immediate)
 */
async function sendTicketConfirmation() {
  const campaign = {
    name: "Ticket Booking Confirmation",
    subject: "🎫 Your Ticket is Confirmed!",
    message: "Thank you for booking! Your ticket details: Event on Dec 25, 2024 at 7 PM.",
    targetAudience: {
      customEmails: ["bookeduser@example.com"]
    },
    scheduledAt: new Date(), // Send immediately
    status: "scheduled"
  };

  try {
    const response = await axios.post('http://localhost:5000/api/campaigns', campaign);
    console.log('✅ Ticket confirmation sent:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

/**
 * Example 4: Weekly newsletter
 */
async function createWeeklyNewsletter() {
  const nextMonday9AM = new Date();
  nextMonday9AM.setDate(nextMonday9AM.getDate() + (1 + 7 - nextMonday9AM.getDay()) % 7);
  nextMonday9AM.setHours(9, 0, 0, 0);

  const campaign = {
    name: "Weekly Newsletter",
    subject: "📰 This Week's Updates",
    message: "Check out what's new this week in our platform!",
    targetAudience: {
      role: "customer"
    },
    recurring: {
      enabled: true,
      frequency: "weekly",
      time: "09:00"
    },
    scheduledAt: nextMonday9AM,
    status: "scheduled"
  };

  try {
    const response = await axios.post('http://localhost:5000/api/campaigns', campaign);
    console.log('✅ Weekly newsletter created:', response.data);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

// Run examples
console.log("Creating campaign examples...\n");

schedulePromotion();
// createDailyReminder();
// sendTicketConfirmation();
// createWeeklyNewsletter();

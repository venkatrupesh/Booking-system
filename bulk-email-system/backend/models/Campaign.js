const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  
  // Recipient filters
  targetAudience: {
    role: String,           // e.g., 'customer', 'student'
    department: String,     // e.g., 'IT', 'Sales'
    customEmails: [String], // specific email list
  },
  
  // Scheduling
  scheduledAt: { type: Date },
  recurring: {
    enabled: { type: Boolean, default: false },
    frequency: { type: String, enum: ['daily', 'weekly', 'monthly'] },
    time: String, // e.g., '09:00'
  },
  
  // Status tracking
  status: { 
    type: String, 
    enum: ['draft', 'scheduled', 'sent', 'failed'],
    default: 'draft'
  },
  sentCount: { type: Number, default: 0 },
  failedCount: { type: Number, default: 0 },
  
  createdAt: { type: Date, default: Date.now },
  lastSentAt: Date,
});

module.exports = mongoose.model("Campaign", campaignSchema);

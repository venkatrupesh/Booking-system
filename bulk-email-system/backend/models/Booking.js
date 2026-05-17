const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  event: { type: String, required: true },
  seats: { type: Number, required: true },
  date: { type: Date, required: true },
  
  // Email verification
  isVerified: { type: Boolean, default: false },
  otp: { type: String },
  otpExpiry: { type: Date },
  
  // Booking status
  status: { 
    type: String, 
    enum: ['pending', 'verified', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  
  bookingId: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Booking", bookingSchema);

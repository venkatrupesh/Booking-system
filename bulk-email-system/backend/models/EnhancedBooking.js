const mongoose = require("mongoose");

const enhancedBookingSchema = new mongoose.Schema({
  bookingId: { type: String, unique: true, required: true },
  
  // Booking Type
  bookingType: { 
    type: String, 
    enum: ['bus', 'train', 'flight', 'movie', 'event'],
    required: true 
  },
  
  // Customer Info
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer'
  },
  
  // Bus Booking Fields
  from: String,
  to: String,
  journeyDate: Date,
  busName: String,
  busNumber: String,
  seatType: String,
  boardingPoint: String,
  droppingPoint: String,
  departureTime: String,
  arrivalTime: String,
  
  // Passengers
  passengers: [{
    name: String,
    age: Number,
    gender: String,
    seatNumber: String
  }],
  
  // Insurance
  insurance: {
    opted: { type: Boolean, default: false },
    amount: { type: Number, default: 0 }
  },
  
  // Event Booking Fields (for backward compatibility)
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  },
  
  tickets: [{
    seatType: String,
    seatNumber: String,
    price: Number,
    qrCode: String
  }],
  
  // Payment Details
  totalAmount: { type: Number, required: true },
  
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentMethod: String,
  paymentId: String,
  orderId: String,
  refundId: String,
  paidAt: Date,
  refundedAt: Date,
  
  // Legacy payment object (for backward compatibility)
  payment: {
    method: String,
    transactionId: String,
    status: String,
    paidAt: Date
  },
  
  // Booking Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  
  // Verification
  verification: {
    isVerified: { type: Boolean, default: false },
    otp: String,
    otpExpiry: Date
  },
  
  // Cancellation
  cancellation: {
    isCancelled: { type: Boolean, default: false },
    cancelledAt: Date,
    reason: String,
    refundAmount: Number,
    refundStatus: { type: String, enum: ['pending', 'processed', 'completed'] }
  },
  
  // Notifications
  notifications: {
    confirmationSent: { type: Boolean, default: false },
    reminderSent: { type: Boolean, default: false },
    qrCodeSent: { type: Boolean, default: false }
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Generate unique booking ID
enhancedBookingSchema.pre('save', function(next) {
  if (!this.bookingId) {
    const prefix = this.bookingType ? this.bookingType.substring(0, 2).toUpperCase() : 'BK';
    this.bookingId = `${prefix}${Date.now()}${Math.floor(Math.random() * 10000)}`;
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("EnhancedBooking", enhancedBookingSchema);

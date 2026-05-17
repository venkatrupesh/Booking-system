const express = require("express");
const router = express.Router();
const EnhancedBooking = require("../models/EnhancedBooking");
const emailQueue = require("../queue");

// Simple mock payment - no Razorpay needed
router.post("/create-order", (req, res) => {
  const { amount } = req.body;
  
  res.json({
    success: true,
    orderId: `order_${Date.now()}`,
    amount: amount * 100,
    currency: "INR",
    mockMode: true
  });
});

router.post("/verify-payment", async (req, res) => {
  try {
    const { bookingData } = req.body;
    
    const booking = new EnhancedBooking({
      ...bookingData,
      paymentStatus: "completed",
      paymentId: `pay_${Date.now()}`,
      orderId: `order_${Date.now()}`,
      paymentMethod: "mock",
      paidAt: new Date()
    });

    await booking.save();

    // Send email
    await emailQueue.add("send-email", {
      to: bookingData.customerEmail,
      subject: `Booking Confirmed - ${booking.bookingId}`,
      message: `Your booking ${booking.bookingId} is confirmed! Amount: ₹${booking.totalAmount}`
    });

    res.json({
      success: true,
      booking: {
        bookingId: booking.bookingId,
        paymentId: booking.paymentId,
        amount: booking.totalAmount
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

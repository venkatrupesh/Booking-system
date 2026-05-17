const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");
const User = require("./models/User");
const Booking = require("./models/Booking");
const emailQueue = require("./queue");
const travelApiService = require("./services/travelApiService");
const smsService = require("./services/smsService");

const userRoutes = require("./routes/userRoutes");
const campaignRoutes = require("./routes/campaignRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Security middleware
const {
  rateLimit,
  securityHeaders,
  sanitizeInput,
  cloudflareIP,
  corsOptions,
  requestLogger,
  errorHandler
} = require("./middleware/security");

const app = express();

// Trust proxy (for Cloudflare)
app.set('trust proxy', true);

// Apply security middleware
app.use(cloudflareIP); // Extract real IP from Cloudflare
app.use(securityHeaders); // Add security headers
app.use(cors(corsOptions)); // CORS with Cloudflare support
app.use(express.json());
app.use(sanitizeInput); // Sanitize all inputs
app.use(requestLogger); // Log all requests

// Connect MongoDB
connectDB();

// Routes
app.use("/api", userRoutes);
app.use("/api", campaignRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// Test route
app.get("/test", (req, res) => {
  res.json({ message: "Test works!" });
});

// Health check
app.get("/", (req, res) => {
  res.send("BookEase API running ✅");
});

// FEEDBACK ENDPOINT (with rate limiting)
app.post("/api/feedback", rateLimit({ max: 5, windowMs: 60000 }), async (req, res) => {
  try {
    const { name, email, bookingId, rating, category, message } = req.body;

    if (!name || !email || !rating || !category || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    console.log('✅ Feedback received:', { name, email, rating, category });

    // Send confirmation email
    await emailQueue.add("send-email", {
      to: email,
      subject: 'Thank You for Your Feedback - BookEase',
      message: `Dear ${name},

Thank you for your feedback!

Rating: ${'⭐'.repeat(rating)} (${rating}/5)
Category: ${category}
${bookingId ? `Booking ID: ${bookingId}` : ''}

Your Message:
"${message}"

We appreciate you taking the time to share your thoughts with us.

Best regards,
BookEase Team`
    });

    // Send SMS confirmation (if phone provided in request)
    if (req.body.phone) {
      await smsService.sendSMS(
        req.body.phone,
        `BookEase: Thank you for your ${rating}-star feedback! We value your opinion and will use it to improve our service. 🙏`
      );
    }

    res.json({
      success: true,
      message: 'Feedback submitted successfully'
    });

  } catch (error) {
    console.error('Feedback error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit feedback',
      error: error.message
    });
  }
});

// TRAVEL API - Search Trains (REAL-TIME with RapidAPI)
app.get("/api/travel/trains/search", async (req, res) => {
  try {
    const { from, to, date } = req.query;
    console.log(`🚆 Searching trains: ${from} → ${to} on ${date}`);
    
    const result = await travelApiService.searchTrains(from, to, date);
    res.json(result);
  } catch (error) {
    console.error('Train search error:', error);
    res.status(500).json({ success: false, message: 'Failed to search trains' });
  }
});

// TRAVEL API - Search Buses
app.post("/api/travel/search-buses", (req, res) => {
  const { from, to, date } = req.body;
  
  const buses = [
    {
      id: 1,
      operator: 'RedBus Express',
      type: 'AC Sleeper',
      departure: '22:00',
      arrival: '06:00',
      duration: '8h',
      price: 1200,
      seatsAvailable: 15,
      rating: 4.5
    },
    {
      id: 2,
      operator: 'VRL Travels',
      type: 'Non-AC Seater',
      departure: '23:30',
      arrival: '07:30',
      duration: '8h',
      price: 800,
      seatsAvailable: 20,
      rating: 4.2
    },
    {
      id: 3,
      operator: 'SRS Travels',
      type: 'AC Semi-Sleeper',
      departure: '21:00',
      arrival: '05:00',
      duration: '8h',
      price: 1000,
      seatsAvailable: 18,
      rating: 4.3
    },
    {
      id: 4,
      operator: 'KPN Travels',
      type: 'Volvo AC Sleeper',
      departure: '20:30',
      arrival: '04:30',
      duration: '8h',
      price: 1500,
      seatsAvailable: 12,
      rating: 4.7
    },
    {
      id: 5,
      operator: 'Orange Travels',
      type: 'AC Seater',
      departure: '23:00',
      arrival: '07:00',
      duration: '8h',
      price: 900,
      seatsAvailable: 25,
      rating: 4.1
    }
  ];

  console.log(`✅ Bus search: ${from} → ${to} on ${date}`);
  res.json({ 
    success: true, 
    data: { 
      buses,
      from,
      to,
      date 
    } 
  });
});

// TRAVEL API - Search Flights (REAL-TIME with RapidAPI)
app.get("/api/travel/flights/search", async (req, res) => {
  try {
    const { from, to, date } = req.query;
    console.log(`✈️ Searching flights: ${from} → ${to} on ${date}`);
    
    const result = await travelApiService.searchFlights(from, to, date);
    res.json(result);
  } catch (error) {
    console.error('Flight search error:', error);
    res.status(500).json({ success: false, message: 'Failed to search flights' });
  }
});

// TRAVEL API - Bus Tracking
app.get("/api/travel/bus/track/:bookingId", (req, res) => {
  const { bookingId } = req.params;
  
  res.json({
    success: true,
    bookingId: bookingId,
    location: {
      lat: 19.0760 + (Math.random() - 0.5) * 0.5,
      lng: 72.8777 + (Math.random() - 0.5) * 0.5,
      speed: Math.floor(Math.random() * 60) + 20,
      lastUpdated: new Date().toISOString(),
      status: 'On Time',
      nextStop: 'Pune Station',
      eta: '2 hours 30 minutes'
    }
  });
});

// BUS BOOKING ENDPOINT (with rate limiting)
app.post("/api/bookings/bus", rateLimit({ max: 10, windowMs: 60000 }), async (req, res) => {
  try {
    const {
      from, to, journeyDate, busOperator, seatType,
      numberOfSeats, boardingPoint, droppingPoint,
      passengers, email, phone, insurance, totalAmount
    } = req.body;

    if (!from || !to || !journeyDate || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const bookingId = `BUS${Date.now()}${Math.floor(Math.random() * 10000)}`;
    const passengerNames = passengers.map(p => p.name).join(', ');

    console.log('✅ Bus booking created:', bookingId);

    // Send confirmation email
    await emailQueue.add("send-email", {
      to: email,
      subject: `🎫 Bus Ticket Confirmed - ${bookingId}`,
      message: `Dear ${passengers[0]?.name || 'Passenger'},

✅ Your bus ticket has been confirmed!

Booking Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🆔 Booking ID: ${bookingId}
🚌 Operator: ${busOperator || 'RedBus Express'}

Journey Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 From: ${from} (${boardingPoint})
📍 To: ${to} (${droppingPoint})
📅 Date: ${new Date(journeyDate).toLocaleDateString()}
💺 Seats: ${numberOfSeats} (${seatType})

Passengers:
${passengers.map((p, i) => `${i + 1}. ${p.name} (${p.age}yrs, ${p.gender})`).join('\n')}

Payment Summary:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Amount: ₹${totalAmount}

Contact: ${phone}

Important Instructions:
• Arrive 15 minutes before departure
• Carry valid ID proof
• Keep this booking ID for reference

Thank you for choosing BookEase! 🎉
Have a safe journey!

Need help? Contact support@bookease.com
`
    });

    // Send SMS confirmation
    await smsService.sendBookingConfirmation(phone, {
      bookingId,
      from,
      to,
      journeyDate,
      numberOfSeats
    });

    res.json({
      success: true,
      message: "Bus booked successfully! Confirmation sent via email & SMS.",
      booking: { bookingId, from, to, journeyDate, totalAmount }
    });

  } catch (error) {
    console.error("Bus booking error:", error);
    res.status(500).json({
      success: false,
      message: "Booking failed. Please try again.",
      error: error.message
    });
  }
});

// SEND EMAIL NOTIFICATION
app.post("/send-notification", async (req, res) => {
  try {
    const { subject, message, role, department, customEmails } = req.body;

    if (!subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Subject and message are required",
      });
    }

    const emailSet = new Set();
    const filter = {};
    if (role) filter.role = role;
    if (department) filter.department = department;

    const users = await User.find(filter);
    users.forEach(user => emailSet.add(user.email));

    if (Array.isArray(customEmails) && customEmails.length > 0) {
      customEmails.forEach(email => emailSet.add(email));
    }

    if (emailSet.size === 0) {
      return res.status(400).json({
        success: false,
        message: "No recipients found",
      });
    }

    for (const email of emailSet) {
      await emailQueue.add("send-email", {
        to: email,
        subject,
        message,
      });
    }

    res.json({
      success: true,
      message: "Emails queued successfully",
      totalRecipients: emailSet.size,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// INITIATE BOOKING - Send OTP
app.post("/initiate-booking", async (req, res) => {
  try {
    const { name, email, event, seats, date } = req.body;

    if (!name || !email || !event || !seats || !date) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    const bookingId = `BK${Date.now()}${Math.floor(Math.random() * 1000)}`;

    const booking = new Booking({
      name, email, event, seats, date,
      otp, otpExpiry, bookingId,
      status: 'pending',
    });
    await booking.save();

    await emailQueue.add("send-email", {
      to: email,
      subject: "🔐 Verify Your Email - OTP Code",
      message: `Hi ${name},\n\nYour OTP: ${otp}\n\nValid for 10 minutes.\nBooking ID: ${bookingId}`,
    });

    res.json({
      success: true,
      message: "OTP sent to your email",
      bookingId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// VERIFY OTP
app.post("/verify-otp", async (req, res) => {
  try {
    const { bookingId, otp } = req.body;

    if (!bookingId || !otp) {
      return res.status(400).json({
        success: false,
        message: "Booking ID and OTP are required",
      });
    }

    const booking = await Booking.findOne({ bookingId });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Booking already verified",
      });
    }

    if (new Date() > booking.otpExpiry) {
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    if (booking.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    booking.isVerified = true;
    booking.status = 'confirmed';
    booking.otp = undefined;
    await booking.save();

    await emailQueue.add("send-email", {
      to: booking.email,
      subject: `🎫 Ticket Confirmed - ${booking.event}`,
      message: `Hi ${booking.name},\n\n✅ Booking confirmed!\n\nBooking ID: ${booking.bookingId}`,
    });

    res.json({
      success: true,
      message: "Email verified! Booking confirmed.",
      booking: {
        bookingId: booking.bookingId,
        name: booking.name,
        event: booking.event,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ BookEase API Server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`🔒 Security: Enabled`);
  console.log(`🛡️  Cloudflare: ${process.env.CLOUDFLARE_ENABLED === 'true' ? 'Ready' : 'Disabled'}`);
});

// Error handler (must be last)
app.use(errorHandler);

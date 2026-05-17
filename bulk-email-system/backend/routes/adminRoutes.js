const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");
const EnhancedBooking = require("../models/EnhancedBooking");
const Event = require("../models/Event");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

// Admin credentials (in production, store in database with hashed password)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@bookease.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123"; // Change this!

/**
 * ADMIN LOGIN
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check admin credentials
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials"
      });
    }

    // Generate admin JWT token
    const token = jwt.sign(
      { email, role: 'admin' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      message: "Admin login successful",
      token,
      admin: { email, role: 'admin' }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

/**
 * Middleware to verify admin token
 */
const verifyAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided"
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only."
      });
    }

    req.admin = decoded;
    next();

  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
};

/**
 * GET DASHBOARD STATS
 */
router.get("/stats", verifyAdmin, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);

    const thisMonth = new Date();
    thisMonth.setDate(1);

    // Total counts
    const totalUsers = await Customer.countDocuments();
    const totalBookings = await EnhancedBooking.countDocuments();
    const totalEvents = await Event.countDocuments();

    // Today's stats
    const todayUsers = await Customer.countDocuments({ createdAt: { $gte: today } });
    const todayBookings = await EnhancedBooking.countDocuments({ createdAt: { $gte: today } });

    // This week's stats
    const weekBookings = await EnhancedBooking.countDocuments({ createdAt: { $gte: thisWeek } });

    // This month's stats
    const monthBookings = await EnhancedBooking.countDocuments({ createdAt: { $gte: thisMonth } });

    // Revenue calculation
    const allBookings = await EnhancedBooking.find();
    const totalRevenue = allBookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);

    const todayBookingsData = await EnhancedBooking.find({ createdAt: { $gte: today } });
    const todayRevenue = todayBookingsData.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);

    const weekBookingsData = await EnhancedBooking.find({ createdAt: { $gte: thisWeek } });
    const weekRevenue = weekBookingsData.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);

    const monthBookingsData = await EnhancedBooking.find({ createdAt: { $gte: thisMonth } });
    const monthRevenue = monthBookingsData.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);

    // Booking types breakdown
    const bookingTypes = await EnhancedBooking.aggregate([
      {
        $group: {
          _id: "$bookingType",
          count: { $sum: 1 },
          revenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    // Recent bookings
    const recentBookings = await EnhancedBooking.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('customerId', 'name email phone');

    res.json({
      success: true,
      stats: {
        total: {
          users: totalUsers,
          bookings: totalBookings,
          events: totalEvents,
          revenue: totalRevenue
        },
        today: {
          users: todayUsers,
          bookings: todayBookings,
          revenue: todayRevenue
        },
        week: {
          bookings: weekBookings,
          revenue: weekRevenue
        },
        month: {
          bookings: monthBookings,
          revenue: monthRevenue
        },
        bookingTypes,
        recentBookings
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

/**
 * GET ALL BOOKINGS
 */
router.get("/bookings", verifyAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const bookings = await EnhancedBooking.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('customerId', 'name email phone');

    const total = await EnhancedBooking.countDocuments();

    res.json({
      success: true,
      bookings,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

/**
 * GET ALL USERS
 */
router.get("/users", verifyAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const users = await Customer.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('bookingHistory');

    const total = await Customer.countDocuments();

    res.json({
      success: true,
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

/**
 * GET SINGLE USER DETAILS
 */
router.get("/users/:id", verifyAdmin, async (req, res) => {
  try {
    const user = await Customer.findById(req.params.id)
      .select('-password')
      .populate('bookingHistory');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const bookings = await EnhancedBooking.find({ customerId: user._id });
    const totalSpent = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);

    res.json({
      success: true,
      user,
      stats: {
        totalBookings: bookings.length,
        totalSpent
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

/**
 * GET ANALYTICS DATA
 */
router.get("/analytics", verifyAdmin, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Daily bookings
    const dailyBookings = await EnhancedBooking.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 },
          revenue: { $sum: "$totalAmount" }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    // Booking types distribution
    const bookingTypes = await EnhancedBooking.aggregate([
      {
        $group: {
          _id: "$bookingType",
          count: { $sum: 1 },
          revenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    // Popular routes
    const popularRoutes = await EnhancedBooking.aggregate([
      {
        $group: {
          _id: {
            from: "$from",
            to: "$to"
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 10
      }
    ]);

    res.json({
      success: true,
      analytics: {
        dailyBookings,
        bookingTypes,
        popularRoutes
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

/**
 * CANCEL BOOKING
 */
router.post("/bookings/:id/cancel", verifyAdmin, async (req, res) => {
  try {
    const booking = await EnhancedBooking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      message: "Booking cancelled successfully",
      booking
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

module.exports = router;

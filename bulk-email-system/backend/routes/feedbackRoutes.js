const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// Submit feedback
router.post('/', async (req, res) => {
  try {
    const { name, email, bookingId, rating, category, message } = req.body;

    // Validate required fields
    if (!name || !email || !rating || !category || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Create feedback
    const feedback = new Feedback({
      name,
      email,
      bookingId,
      rating,
      category,
      message
    });

    await feedback.save();

    // Send email using nodemailer directly (skip queue for now)
    const nodemailer = require('nodemailer');
    
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Send confirmation email to user
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank You for Your Feedback - BookEase',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">🎫 BookEase</h1>
          </div>
          
          <div style="padding: 30px; background: #f9fafb;">
            <h2 style="color: #1f2937;">Thank You for Your Feedback!</h2>
            
            <p style="color: #4b5563; font-size: 16px;">
              Dear ${name},
            </p>
            
            <p style="color: #4b5563; font-size: 16px;">
              We've received your feedback and truly appreciate you taking the time to share your thoughts with us.
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #2563eb; margin-top: 0;">Your Feedback Summary</h3>
              <p><strong>Rating:</strong> ${'⭐'.repeat(rating)} (${rating}/5)</p>
              <p><strong>Category:</strong> ${category.charAt(0).toUpperCase() + category.slice(1)}</p>
              ${bookingId ? `<p><strong>Booking ID:</strong> ${bookingId}</p>` : ''}
              <p><strong>Message:</strong></p>
              <p style="color: #6b7280; font-style: italic;">"${message}"</p>
            </div>
            
            <p style="color: #4b5563; font-size: 16px;">
              Our team will review your feedback and take appropriate action.
            </p>
          </div>
        </div>
      `
    });
    });

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      feedback: {
        id: feedback._id,
        rating: feedback.rating,
        category: feedback.category
      }
    });

  } catch (error) {
    console.error('Feedback submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit feedback',
      error: error.message
    });
  }
});

// Get all feedback (admin only - add auth middleware in production)
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({
      success: true,
      count: feedbacks.length,
      feedbacks
    });
  } catch (error) {
    console.error('Fetch feedback error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback'
    });
  }
});

module.exports = router;

const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");
const jwt = require("jsonwebtoken");
const emailQueue = require("../queue");
const smsService = require("../services/smsService");
const EmailValidator = require("../utils/emailValidator");
const EmailVerifier = require("../utils/emailVerifier");
const captchaVerifier = require("../utils/captchaVerifier");

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

/**
 * REGISTER - Create new customer account
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone, captchaToken } = req.body;

    // Verify CAPTCHA first (if configured)
    if (captchaVerifier.isConfigured()) {
      console.log('🔒 Verifying CAPTCHA...');
      const captchaResult = await captchaVerifier.verify(captchaToken, req.ip);
      
      if (!captchaResult.success) {
        console.log('❌ CAPTCHA verification failed');
        return res.status(400).json({
          success: false,
          message: 'Please complete the CAPTCHA verification',
          captchaRequired: true
        });
      }
      console.log('✅ CAPTCHA verified');
    } else {
      console.log('⚠️  CAPTCHA not configured - skipping verification');
    }

    // Validate email format and check for disposable emails
    console.log('🔍 Validating email:', email);
    const quickValidation = EmailValidator.quickValidate(email);
    
    if (!quickValidation.valid) {
      console.log('❌ Email validation failed:', quickValidation.errors);
      return res.status(400).json({
        success: false,
        message: quickValidation.errors[0],
        suggestion: quickValidation.suggestion
      });
    }

    // Show warning if there's a typo suggestion
    if (quickValidation.suggestion) {
      console.log('⚠️  Possible typo detected:', quickValidation.suggestion);
    }

    // Check if domain can receive emails (MX record check)
    console.log('🔍 Checking if email domain can receive emails...');
    const fullValidation = await EmailValidator.validate(email);
    
    if (!fullValidation.valid) {
      console.log('❌ Email domain validation failed:', fullValidation.errors);
      return res.status(400).json({
        success: false,
        message: fullValidation.errors[0],
        suggestion: fullValidation.suggestion
      });
    }

    // Advanced verification - Check if email looks suspicious
    console.log('🔍 Checking email quality...');
    const verificationResult = await EmailVerifier.verify(email);
    const qualityScore = EmailVerifier.getQualityScore(email);
    
    console.log('   Quality Score:', qualityScore + '/100');
    
    if (verificationResult.warnings.length > 0) {
      console.log('⚠️  Warnings:', verificationResult.warnings);
    }

    // Block emails with very low quality score
    if (qualityScore < 40) {
      console.log('❌ Email quality too low:', qualityScore);
      return res.status(400).json({
        success: false,
        message: "Please use a valid, real email address. Email addresses with only numbers or test patterns are not allowed.",
        warnings: verificationResult.warnings
      });
    }

    // Warn but allow emails with medium quality score
    if (qualityScore < 70) {
      console.log('⚠️  Email quality is low but acceptable:', qualityScore);
    }

    console.log('✅ Email validation passed');

    // Check if customer exists
    const existingCustomer = await Customer.findOne({ email });
    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Generate verification token
    const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();

    // Create customer
    const customer = new Customer({
      name,
      email,
      password,
      phone,
      verificationToken
    });

    await customer.save();

    // Send verification email (PRIMARY METHOD)
    await emailQueue.add("send-email", {
      to: email,
      subject: "🎫 Verify Your BookEase Account",
      message: `Hi ${name},\n\nWelcome to BookEase - Your Complete Ticket Booking Platform!\n\n✅ Your verification code is: ${verificationToken}\n\nThis code is valid for 10 minutes. Please enter it on the verification page to activate your account.\n\nOnce verified, you can start booking:\n🚌 Bus Tickets\n🚂 Train Tickets\n✈️ Flight Tickets\n🎬 Movie Tickets\n🎉 Event Tickets\n\nThank you for choosing BookEase!\n\nBest regards,\nThe BookEase Team`
    });

    // Log OTP to console for easy testing
    console.log('📧 Verification Email Sent');
    console.log('   Email:', email);
    console.log('   OTP:', verificationToken);
    console.log('   Quality Score:', qualityScore + '/100');
    console.log('   Customer ID:', customer._id);

    // Optional: Send SMS if phone is provided and Fast2SMS is configured
    if (phone && process.env.FAST2SMS_API_KEY) {
      const smsResult = await smsService.sendOTP(phone, verificationToken);
      if (smsResult.success) {
        console.log('📱 SMS also sent to:', phone);
      }
    }

    res.json({
      success: true,
      message: "Registration successful! Please check your email for verification code.",
      customerId: customer._id,
      email: email,
      qualityScore: qualityScore,
      warning: verificationResult.warnings.length > 0 ? verificationResult.warnings[0] : null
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
 * VERIFY EMAIL
 */
router.post("/verify-email", async (req, res) => {
  try {
    const { email, verificationToken } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please provide email address"
      });
    }

    const customer = await Customer.findOne({ email });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    if (customer.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Email already verified"
      });
    }

    if (customer.verificationToken !== verificationToken) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification code"
      });
    }

    customer.isVerified = true;
    customer.verificationToken = undefined;
    await customer.save();

    console.log('✅ Email verified for:', email);

    // Send welcome email
    await emailQueue.add("send-email", {
      to: email,
      subject: "🎉 Welcome to BookEase!",
      message: `Hi ${customer.name},\n\nYour account has been successfully verified!\n\nYou can now:\n✅ Book bus, train, and flight tickets\n✅ Book movie and event tickets\n✅ Track your bookings\n✅ Manage your profile\n\nStart booking now at: http://localhost:3000\n\nThank you for choosing BookEase!\n\nBest regards,\nThe BookEase Team`
    });

    // Optional: Send welcome SMS if phone is provided and Fast2SMS is configured
    if (customer.phone && process.env.FAST2SMS_API_KEY) {
      await smsService.sendSMS(
        customer.phone,
        `Welcome to BookEase! Your account is now verified. Start booking your journey today! 🎉`
      );
    }

    res.json({
      success: true,
      message: "Email verified successfully! You can now login."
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
 * LOGIN
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const customer = await Customer.findOne({ email });

    if (!customer) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    if (!customer.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email first"
      });
    }

    const isMatch = await customer.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Update last login
    customer.lastLogin = new Date();
    await customer.save();

    // Send login notification SMS
    if (customer.phone) {
      await smsService.sendSMS(
        customer.phone,
        `BookEase: New login detected on your account at ${new Date().toLocaleString()}. If this wasn't you, please contact support immediately.`
      );
    }

    // Generate JWT token
    const token = jwt.sign(
      { customerId: customer._id, email: customer.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        role: customer.role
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
 * GET PROFILE
 */
router.get("/profile", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided"
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const customer = await Customer.findById(decoded.customerId)
      .select('-password')
      .populate('bookingHistory');

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    res.json({
      success: true,
      customer
    });

  } catch (error) {
    console.error(error);
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
});

/**
 * UPDATE PROFILE
 */
router.put("/profile", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided"
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const { name, phone } = req.body;

    const customer = await Customer.findById(decoded.customerId);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    // Update allowed fields
    if (name) customer.name = name;
    if (phone !== undefined) customer.phone = phone;

    await customer.save();

    // Return updated customer without password
    const updatedCustomer = await Customer.findById(customer._id)
      .select('-password')
      .populate('bookingHistory');

    res.json({
      success: true,
      message: "Profile updated successfully",
      customer: updatedCustomer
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
 * FORGOT PASSWORD - Send reset link
 */
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const customer = await Customer.findOne({ email });

    if (!customer) {
      // Don't reveal if email exists (security best practice)
      return res.json({
        success: true,
        message: "If an account exists with this email, you will receive a password reset link."
      });
    }

    // Generate reset token
    const resetToken = Math.floor(100000 + Math.random() * 900000).toString();
    const resetTokenExpiry = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes

    customer.resetPasswordToken = resetToken;
    customer.resetPasswordExpiry = resetTokenExpiry;
    await customer.save();

    // Send reset email
    await emailQueue.add("send-email", {
      to: email,
      subject: "🔐 Reset Your BookEase Password",
      message: `Hi ${customer.name},\n\nWe received a request to reset your password.\n\nYour password reset code is: ${resetToken}\n\nThis code will expire in 30 minutes.\n\nIf you didn't request this, please ignore this email.\n\nBest regards,\nThe BookEase Team`
    });

    console.log('🔐 Password reset email sent to:', email);
    console.log('   Reset Token:', resetToken);

    res.json({
      success: true,
      message: "If an account exists with this email, you will receive a password reset link."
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
 * RESET PASSWORD - Verify token and reset password
 */
router.post("/reset-password", async (req, res) => {
  try {
    const { email, resetToken, newPassword } = req.body;

    const customer = await Customer.findOne({ email });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Invalid reset token"
      });
    }

    // Check if token is valid and not expired
    if (customer.resetPasswordToken !== resetToken) {
      return res.status(400).json({
        success: false,
        message: "Invalid reset token"
      });
    }

    if (customer.resetPasswordExpiry < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Reset token has expired. Please request a new one."
      });
    }

    // Update password
    customer.password = newPassword; // Will be hashed by pre-save hook
    customer.resetPasswordToken = undefined;
    customer.resetPasswordExpiry = undefined;
    await customer.save();

    console.log('✅ Password reset successful for:', email);

    // Send confirmation email
    await emailQueue.add("send-email", {
      to: email,
      subject: "✅ Your Password Has Been Reset",
      message: `Hi ${customer.name},\n\nYour password has been successfully reset.\n\nIf you didn't make this change, please contact us immediately.\n\nBest regards,\nThe BookEase Team`
    });

    res.json({
      success: true,
      message: "Password reset successful. You can now login with your new password."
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

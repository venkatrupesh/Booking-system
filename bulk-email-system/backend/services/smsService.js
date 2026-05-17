/**
 * SMS Service using Fast2SMS
 * FREE: 100 SMS per day
 * 
 * Setup:
 * 1. Sign up at https://www.fast2sms.com/
 * 2. Get API key from dashboard
 * 3. Add to .env: FAST2SMS_API_KEY=your_key_here
 */

const axios = require('axios');
const https = require('https');

// Create axios instance with SSL certificate handling for Windows
const axiosInstance = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false // Disable SSL verification for Fast2SMS API
  })
});

class SMSService {
  constructor() {
    this.apiKey = process.env.FAST2SMS_API_KEY || '';
    this.apiUrl = 'https://www.fast2sms.com/dev/bulkV2';
  }

  /**
   * Send SMS using Fast2SMS
   * @param {string} phone - Phone number (10 digits, no +91)
   * @param {string} message - SMS message
   */
  async sendSMS(phone, message) {
    try {
      // Check if API key is configured
      if (!this.apiKey) {
        console.log('⚠️  Fast2SMS API key not configured. SMS not sent.');
        return {
          success: false,
          message: 'SMS service not configured'
        };
      }

      // Clean phone number (remove +91, spaces, etc.)
      const cleanPhone = phone.replace(/[^0-9]/g, '').slice(-10);

      // Validate phone number
      if (cleanPhone.length !== 10) {
        throw new Error('Invalid phone number. Must be 10 digits.');
      }

      // Send SMS via Fast2SMS API using axiosInstance with SSL handling
      const response = await axiosInstance.post(
        this.apiUrl,
        {
          route: 'v3',
          sender_id: 'TXTIND',
          message: message,
          language: 'english',
          flash: 0,
          numbers: cleanPhone
        },
        {
          headers: {
            'authorization': this.apiKey,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log(`✅ SMS sent to ${cleanPhone}`);
      
      return {
        success: true,
        message: 'SMS sent successfully',
        data: response.data
      };

    } catch (error) {
      console.error('❌ SMS sending failed:', error.message);
      
      return {
        success: false,
        message: error.message,
        error: error.response?.data || error.message
      };
    }
  }

  /**
   * Send OTP SMS
   * @param {string} phone - Phone number
   * @param {string} otp - OTP code
   */
  async sendOTP(phone, otp) {
    const message = `Your BookEase verification code is: ${otp}. Valid for 10 minutes. Do not share this code with anyone.`;
    return await this.sendSMS(phone, message);
  }

  /**
   * Send Booking Confirmation SMS
   * @param {string} phone - Phone number
   * @param {object} bookingData - Booking details
   */
  async sendBookingConfirmation(phone, bookingData) {
    const message = `BookEase: Your booking is confirmed! 
Booking ID: ${bookingData.bookingId}
From: ${bookingData.from}
To: ${bookingData.to}
Date: ${new Date(bookingData.journeyDate).toLocaleDateString()}
Seats: ${bookingData.numberOfSeats}
Check your email for ticket details.`;

    return await this.sendSMS(phone, message);
  }

  /**
   * Send Custom SMS
   * @param {string} phone - Phone number
   * @param {string} template - Message template
   * @param {object} data - Data to replace in template
   */
  async sendCustomSMS(phone, template, data = {}) {
    let message = template;
    
    // Replace placeholders
    Object.keys(data).forEach(key => {
      message = message.replace(`{${key}}`, data[key]);
    });

    return await this.sendSMS(phone, message);
  }

  /**
   * Check SMS balance (Fast2SMS)
   */
  async checkBalance() {
    try {
      if (!this.apiKey) {
        return { success: false, message: 'API key not configured' };
      }

      const response = await axiosInstance.get(
        'https://www.fast2sms.com/dev/wallet',
        {
          headers: {
            'authorization': this.apiKey
          }
        }
      );

      return {
        success: true,
        balance: response.data.wallet,
        data: response.data
      };

    } catch (error) {
      console.error('Failed to check SMS balance:', error.message);
      return {
        success: false,
        message: error.message
      };
    }
  }
}

module.exports = new SMSService();

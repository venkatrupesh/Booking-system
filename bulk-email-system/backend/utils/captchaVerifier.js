/**
 * Google reCAPTCHA Verifier
 * Verifies reCAPTCHA tokens from frontend
 */

const axios = require('axios');
const https = require('https');

// Create axios instance with SSL handling
const axiosInstance = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false
  })
});

class CaptchaVerifier {
  constructor() {
    this.secretKey = process.env.RECAPTCHA_SECRET_KEY || '';
    this.verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
  }

  /**
   * Verify reCAPTCHA token
   * @param {string} token - reCAPTCHA token from frontend
   * @param {string} remoteip - User's IP address (optional)
   */
  async verify(token, remoteip = null) {
    try {
      // Check if secret key is configured
      if (!this.secretKey) {
        console.log('⚠️  reCAPTCHA secret key not configured. Skipping verification.');
        return {
          success: true, // Allow in development without CAPTCHA
          message: 'CAPTCHA not configured',
          score: 1.0
        };
      }

      if (!token) {
        return {
          success: false,
          message: 'CAPTCHA token is required',
          score: 0
        };
      }

      // Verify with Google
      const params = new URLSearchParams();
      params.append('secret', this.secretKey);
      params.append('response', token);
      if (remoteip) {
        params.append('remoteip', remoteip);
      }

      const response = await axiosInstance.post(this.verifyUrl, params);

      const result = response.data;

      if (result.success) {
        console.log('✅ CAPTCHA verified successfully');
        return {
          success: true,
          message: 'CAPTCHA verified',
          score: result.score || 1.0,
          challenge_ts: result.challenge_ts,
          hostname: result.hostname
        };
      } else {
        console.log('❌ CAPTCHA verification failed:', result['error-codes']);
        return {
          success: false,
          message: 'CAPTCHA verification failed',
          errors: result['error-codes'],
          score: 0
        };
      }

    } catch (error) {
      console.error('❌ CAPTCHA verification error:', error.message);
      
      // In case of error, allow registration (fail open)
      // You can change this to fail closed (block registration) if preferred
      return {
        success: true, // Fail open - allow registration even if CAPTCHA service is down
        message: 'CAPTCHA service error - allowing registration',
        error: error.message,
        score: 0.5
      };
    }
  }

  /**
   * Check if CAPTCHA is configured
   */
  isConfigured() {
    return !!this.secretKey;
  }
}

module.exports = new CaptchaVerifier();

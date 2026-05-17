/**
 * Advanced Email Verifier
 * Adds additional checks beyond basic validation
 */

const axios = require('axios');

class EmailVerifier {
  /**
   * Check if email looks suspicious
   * This catches common patterns of fake emails
   */
  static isSuspicious(email) {
    const suspicious = {
      valid: true,
      warnings: []
    };

    const [username, domain] = email.split('@');

    // Check 1: Very short username (less than 3 characters)
    if (username.length < 3) {
      suspicious.warnings.push('Email username is very short');
    }

    // Check 2: Only numbers in username
    if (/^\d+$/.test(username)) {
      suspicious.warnings.push('Email username contains only numbers - this may not be a real email');
      suspicious.valid = false;
    }

    // Check 3: Random-looking username (lots of numbers)
    const numberCount = (username.match(/\d/g) || []).length;
    if (numberCount > username.length * 0.7) {
      suspicious.warnings.push('Email looks randomly generated');
    }

    // Check 4: Common test patterns
    const testPatterns = ['test', 'fake', 'dummy', 'sample', 'example', '123', '000', '999'];
    for (const pattern of testPatterns) {
      if (username.toLowerCase().includes(pattern)) {
        suspicious.warnings.push(`Email contains test pattern: ${pattern}`);
      }
    }

    // Check 5: Sequential numbers (123, 456, 789, etc.)
    if (/123|234|345|456|567|678|789|890/.test(username)) {
      suspicious.warnings.push('Email contains sequential numbers');
    }

    // Check 6: Repeated characters (aaa, 111, etc.)
    if (/(.)\1{2,}/.test(username)) {
      suspicious.warnings.push('Email contains repeated characters');
    }

    return suspicious;
  }

  /**
   * Comprehensive email verification
   */
  static async verify(email) {
    const result = {
      valid: true,
      email: email,
      errors: [],
      warnings: [],
      confidence: 100 // 0-100 score
    };

    // Check for suspicious patterns
    const suspiciousCheck = this.isSuspicious(email);
    
    if (!suspiciousCheck.valid) {
      result.valid = false;
      result.errors.push('Email appears to be fake or invalid');
      result.confidence = 0;
      return result;
    }

    if (suspiciousCheck.warnings.length > 0) {
      result.warnings = suspiciousCheck.warnings;
      result.confidence -= suspiciousCheck.warnings.length * 15;
    }

    // Adjust confidence based on warnings
    if (result.confidence < 50) {
      result.valid = false;
      result.errors.push('Email has low confidence score - please use a real email address');
    }

    return result;
  }

  /**
   * Check if email is from a major provider (more likely to be real)
   */
  static isMajorProvider(email) {
    const majorProviders = [
      'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com',
      'icloud.com', 'protonmail.com', 'aol.com', 'mail.com',
      'zoho.com', 'yandex.com', 'gmx.com'
    ];

    const domain = email.split('@')[1]?.toLowerCase();
    return majorProviders.includes(domain);
  }

  /**
   * Get email quality score
   */
  static getQualityScore(email) {
    let score = 100;
    const [username, domain] = email.split('@');

    // Deduct points for suspicious patterns
    if (/^\d+$/.test(username)) score -= 50; // Only numbers
    if (username.length < 3) score -= 20; // Too short
    if (/123|234|345|456|567|678|789/.test(username)) score -= 15; // Sequential
    if (/(.)\1{2,}/.test(username)) score -= 15; // Repeated chars
    
    const numberCount = (username.match(/\d/g) || []).length;
    if (numberCount > username.length * 0.7) score -= 20; // Too many numbers

    // Add points for major providers
    if (this.isMajorProvider(email)) score += 10;

    // Add points for longer usernames (more likely to be real)
    if (username.length > 8) score += 10;

    return Math.max(0, Math.min(100, score));
  }
}

module.exports = EmailVerifier;

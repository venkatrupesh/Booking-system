/**
 * Email Validator Utility
 * Validates email addresses to prevent rate limiting and bounced emails
 * 
 * Features:
 * - Format validation
 * - DNS MX record check
 * - Disposable email detection
 * - Common typo detection
 */

const dns = require('dns').promises;

// List of disposable/temporary email domains to block
const DISPOSABLE_DOMAINS = [
  'tempmail.com', 'throwaway.email', '10minutemail.com', 'guerrillamail.com',
  'mailinator.com', 'maildrop.cc', 'temp-mail.org', 'fakeinbox.com',
  'trashmail.com', 'yopmail.com', 'getnada.com', 'emailondeck.com',
  'sharklasers.com', 'guerrillamail.info', 'grr.la', 'guerrillamail.biz',
  'spam4.me', 'guerrillamail.de', 'guerrillamail.net', 'guerrillamail.org',
  'guerrillamail.com', 'mailnesia.com', 'mintemail.com', 'mytemp.email'
];

// Common email typos
const COMMON_TYPOS = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmil.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'yahooo.com': 'yahoo.com',
  'yaho.com': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outloo.com': 'outlook.com'
};

class EmailValidator {
  /**
   * Validate email format using regex
   */
  static isValidFormat(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Extract domain from email
   */
  static getDomain(email) {
    return email.split('@')[1]?.toLowerCase();
  }

  /**
   * Check if domain is disposable/temporary
   */
  static isDisposable(email) {
    const domain = this.getDomain(email);
    return DISPOSABLE_DOMAINS.includes(domain);
  }

  /**
   * Check for common typos and suggest correction
   */
  static checkTypo(email) {
    const domain = this.getDomain(email);
    if (COMMON_TYPOS[domain]) {
      return {
        hasTypo: true,
        suggestion: email.replace(domain, COMMON_TYPOS[domain])
      };
    }
    return { hasTypo: false };
  }

  /**
   * Check if domain has valid MX records (mail servers)
   */
  static async hasMXRecords(email) {
    try {
      const domain = this.getDomain(email);
      const mxRecords = await dns.resolveMx(domain);
      return mxRecords && mxRecords.length > 0;
    } catch (error) {
      // DNS lookup failed - domain doesn't exist or has no MX records
      return false;
    }
  }

  /**
   * Comprehensive email validation
   */
  static async validate(email) {
    const result = {
      valid: false,
      email: email,
      errors: [],
      warnings: [],
      suggestion: null
    };

    // 1. Check format
    if (!this.isValidFormat(email)) {
      result.errors.push('Invalid email format');
      return result;
    }

    // 2. Check for disposable email
    if (this.isDisposable(email)) {
      result.errors.push('Disposable/temporary email addresses are not allowed');
      return result;
    }

    // 3. Check for common typos
    const typoCheck = this.checkTypo(email);
    if (typoCheck.hasTypo) {
      result.warnings.push(`Did you mean ${typoCheck.suggestion}?`);
      result.suggestion = typoCheck.suggestion;
    }

    // 4. Check MX records (verify domain can receive emails)
    const hasMX = await this.hasMXRecords(email);
    if (!hasMX) {
      result.errors.push('Email domain does not exist or cannot receive emails');
      return result;
    }

    // All checks passed
    result.valid = true;
    return result;
  }

  /**
   * Quick validation (without DNS check) for faster response
   */
  static quickValidate(email) {
    const result = {
      valid: false,
      email: email,
      errors: [],
      warnings: [],
      suggestion: null
    };

    // Check format
    if (!this.isValidFormat(email)) {
      result.errors.push('Invalid email format');
      return result;
    }

    // Check for disposable email
    if (this.isDisposable(email)) {
      result.errors.push('Disposable/temporary email addresses are not allowed');
      return result;
    }

    // Check for common typos
    const typoCheck = this.checkTypo(email);
    if (typoCheck.hasTypo) {
      result.warnings.push(`Did you mean ${typoCheck.suggestion}?`);
      result.suggestion = typoCheck.suggestion;
    }

    result.valid = true;
    return result;
  }
}

module.exports = EmailValidator;

/**
 * Password Strength Checker
 * Enterprise-grade password validation
 */

export const checkPasswordStrength = (password) => {
  if (!password) {
    return {
      score: 0,
      strength: 'none',
      feedback: [],
      color: '#e5e7eb'
    };
  }

  let score = 0;
  const feedback = [];

  // Length check
  if (password.length >= 8) score += 20;
  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;
  
  if (password.length < 8) {
    feedback.push('Use at least 8 characters');
  }

  // Lowercase letters
  if (/[a-z]/.test(password)) {
    score += 10;
  } else {
    feedback.push('Add lowercase letters (a-z)');
  }

  // Uppercase letters
  if (/[A-Z]/.test(password)) {
    score += 10;
  } else {
    feedback.push('Add uppercase letters (A-Z)');
  }

  // Numbers
  if (/\d/.test(password)) {
    score += 10;
  } else {
    feedback.push('Add numbers (0-9)');
  }

  // Special characters
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    score += 15;
  } else {
    feedback.push('Add special characters (!@#$%^&*)');
  }

  // No common patterns
  const commonPatterns = ['123', 'abc', 'password', 'qwerty', '111', '000'];
  const hasCommonPattern = commonPatterns.some(pattern => 
    password.toLowerCase().includes(pattern)
  );
  
  if (hasCommonPattern) {
    score -= 20;
    feedback.push('Avoid common patterns (123, abc, password)');
  }

  // No repeated characters
  if (/(.)\1{2,}/.test(password)) {
    score -= 10;
    feedback.push('Avoid repeated characters (aaa, 111)');
  }

  // Bonus for variety
  const variety = [
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
  ].filter(Boolean).length;

  if (variety === 4) score += 15;

  // Cap score at 100
  score = Math.min(100, Math.max(0, score));

  // Determine strength level
  let strength, color;
  if (score < 30) {
    strength = 'weak';
    color = '#ef4444';
  } else if (score < 60) {
    strength = 'fair';
    color = '#f59e0b';
  } else if (score < 80) {
    strength = 'good';
    color = '#3b82f6';
  } else {
    strength = 'strong';
    color = '#10b981';
  }

  return {
    score,
    strength,
    feedback,
    color
  };
};

export const generateStrongPassword = () => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const special = '!@#$%^&*()_+-=[]{}';
  
  const all = lowercase + uppercase + numbers + special;
  
  let password = '';
  
  // Ensure at least one of each type
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];
  
  // Fill the rest (12-16 characters total)
  const length = 12 + Math.floor(Math.random() * 5);
  for (let i = password.length; i < length; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
};

export const getPasswordSuggestions = (password) => {
  const suggestions = [];
  
  if (password.length < 12) {
    suggestions.push('Make it longer (12+ characters recommended)');
  }
  
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    suggestions.push('Mix uppercase and lowercase letters');
  }
  
  if (!/\d/.test(password)) {
    suggestions.push('Include numbers for extra security');
  }
  
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    suggestions.push('Add special characters (!@#$%^&*)');
  }
  
  return suggestions;
};

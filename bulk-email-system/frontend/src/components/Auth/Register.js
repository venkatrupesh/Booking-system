import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { checkPasswordStrength, generateStrongPassword } from '../../utils/passwordStrength';
import './Auth.css';

function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  });
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, strength: 'none' });
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [suggestedPassword, setSuggestedPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const captchaRef = useRef(null);
  const navigate = useNavigate();

  // Load reCAPTCHA script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Define callback for reCAPTCHA
    window.onCaptchaSuccess = (token) => {
      setCaptchaToken(token);
    };

    window.onCaptchaExpired = () => {
      setCaptchaToken('');
    };

    return () => {
      document.body.removeChild(script);
      delete window.onCaptchaSuccess;
      delete window.onCaptchaExpired;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Check password strength in real-time
    if (name === 'password') {
      const strength = checkPasswordStrength(value);
      setPasswordStrength(strength);
      
      // Show suggestion if password is weak
      if (value && strength.score < 60) {
        setShowSuggestion(true);
      } else {
        setShowSuggestion(false);
      }
    }
  };

  const handleGeneratePassword = () => {
    const generated = generateStrongPassword();
    setSuggestedPassword(generated);
    setFormData({
      ...formData,
      password: generated,
      confirmPassword: generated
    });
    setPasswordStrength(checkPasswordStrength(generated));
    setShowSuggestion(false);
    toast.success('Strong password generated! You can copy it now.');
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    // Warn if password is too weak
    if (passwordStrength.score < 30) {
      toast.error('Password is too weak. Please use a stronger password or generate one.');
      return;
    }

    // Check if CAPTCHA is completed (only if site key is configured)
    const siteKey = process.env.REACT_APP_RECAPTCHA_SITE_KEY;
    if (siteKey && !captchaToken) {
      toast.error('Please complete the CAPTCHA verification');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        ...formData,
        captchaToken
      });
      
      if (response.data.success) {
        // Show warning if there's a typo suggestion
        if (response.data.warning) {
          toast.warning(response.data.warning);
        }
        
        toast.success('Registration successful! Check your email for verification code.');
        setStep(2);
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      const suggestion = error.response?.data?.suggestion;
      
      if (suggestion) {
        toast.error(`${errorMessage}. Did you mean ${suggestion}?`);
      } else {
        toast.error(errorMessage);
      }

      // Reset CAPTCHA on error
      if (window.grecaptcha) {
        window.grecaptcha.reset();
        setCaptchaToken('');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/verify-email', {
        email: formData.email,
        verificationToken: verificationCode
      });
      
      if (response.data.success) {
        toast.success('Email verified! You can now login.');
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card card">
          {step === 1 ? (
            <>
              <div className="auth-header">
                <h1>📝 Register</h1>
                <p>Create your account to start booking</p>
              </div>

              <form onSubmit={handleRegister} className="auth-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number (Optional)</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="9876543210 (10 digits)"
                    pattern="[0-9]{10}"
                    title="Please enter 10 digit phone number"
                  />
                  <small className="form-text">For booking notifications and updates</small>
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Create a strong password"
                      minLength="6"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  
                  {/* Password Strength Meter */}
                  {formData.password && (
                    <div className="password-strength-container">
                      <div className="password-strength-bar">
                        <div 
                          className="password-strength-fill"
                          style={{ 
                            width: `${passwordStrength.score}%`,
                            backgroundColor: passwordStrength.color
                          }}
                        ></div>
                      </div>
                      <div className="password-strength-label">
                        <span style={{ color: passwordStrength.color, fontWeight: 600 }}>
                          {passwordStrength.strength.toUpperCase()}
                        </span>
                        <span style={{ color: '#666', fontSize: '0.85rem' }}>
                          {passwordStrength.score}/100
                        </span>
                      </div>
                      {passwordStrength.feedback.length > 0 && (
                        <ul className="password-feedback">
                          {passwordStrength.feedback.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Weak Password Suggestion */}
                  {showSuggestion && (
                    <div className="password-suggestion">
                      <p style={{ color: '#f59e0b', fontSize: '0.9rem', marginBottom: '10px' }}>
                        ⚠️ Your password is weak. We recommend using a stronger password.
                      </p>
                      <button
                        type="button"
                        onClick={handleGeneratePassword}
                        className="btn btn-secondary"
                        style={{ width: '100%' }}
                      >
                        🎲 Generate Strong Password
                      </button>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Confirm Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Re-enter your password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                {/* reCAPTCHA */}
                {process.env.REACT_APP_RECAPTCHA_SITE_KEY && (
                  <div className="form-group" style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                    <div
                      className="g-recaptcha"
                      data-sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
                      data-callback="onCaptchaSuccess"
                      data-expired-callback="onCaptchaExpired"
                    ></div>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                >
                  {loading ? '⏳ Creating Account...' : '✅ Register'}
                </button>
              </form>

              <div className="auth-footer">
                <p>Already have an account? <Link to="/login">Login here</Link></p>
              </div>
            </>
          ) : (
            <>
              <div className="auth-header">
                <h1>📧 Verify Email</h1>
                <p>Enter the verification code sent to {formData.email}</p>
              </div>

              <form onSubmit={handleVerify} className="auth-form">
                <div className="form-group">
                  <label>Verification Code</label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="form-control otp-input"
                    placeholder="000000"
                    maxLength="6"
                    required
                  />
                  <small className="form-text">Check your email inbox for 6-digit code</small>
                </div>

                <button
                  type="submit"
                  className="btn btn-success btn-lg"
                  disabled={loading}
                >
                  {loading ? '⏳ Verifying...' : '✅ Verify Email'}
                </button>
              </form>

              <div className="auth-footer">
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  Didn't receive email? Check spam folder or wait 30 seconds.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Register;

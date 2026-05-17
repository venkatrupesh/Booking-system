import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { checkPasswordStrength, generateStrongPassword } from '../utils/passwordStrength';
import '../components/Auth/Auth.css';

function ResetPassword() {
  const [formData, setFormData] = useState({
    email: '',
    resetToken: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, strength: 'none' });
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [suggestedPassword, setSuggestedPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'newPassword') {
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
      newPassword: generated,
      confirmPassword: generated
    });
    setPasswordStrength(checkPasswordStrength(generated));
    setShowSuggestion(false);
    toast.success('Strong password generated! You can copy it now.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordStrength.score < 30) {
      toast.error('Password is too weak. Please use a stronger password or generate one.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/reset-password', {
        email: formData.email,
        resetToken: formData.resetToken,
        newPassword: formData.newPassword
      });
      
      if (response.data.success) {
        toast.success('Password reset successful! You can now login.');
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card card">
          <div className="auth-header">
            <h1>🔑 Reset Password</h1>
            <p>Enter the code from your email and create a new password</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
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
              <label>Reset Code</label>
              <input
                type="text"
                name="resetToken"
                value={formData.resetToken}
                onChange={handleChange}
                className="form-control otp-input"
                placeholder="000000"
                maxLength="6"
                required
              />
              <small className="form-text">Enter the 6-digit code from your email</small>
            </div>

            <div className="form-group">
              <label>New Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Create a strong password"
                  minLength="6"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  aria-label={showNewPassword ? "Hide password" : "Show password"}
                >
                  {showNewPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              
              {/* Password Strength Meter */}
              {formData.newPassword && (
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
              <label>Confirm New Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Re-enter your new password"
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

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? '⏳ Resetting...' : '✅ Reset Password'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Remember your password? <Link to="/login">Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;

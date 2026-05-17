import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../components/Auth/Auth.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/forgot-password', {
        email
      });
      
      if (response.data.success) {
        toast.success('Password reset code sent to your email!');
        setEmailSent(true);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card card">
          <div className="auth-header">
            <h1>🔐 Forgot Password</h1>
            <p>Enter your email to receive a password reset code</p>
          </div>

          {!emailSent ? (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control"
                  placeholder="your.email@example.com"
                  required
                />
                <small className="form-text">
                  We'll send a 6-digit code to reset your password
                </small>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={loading}
              >
                {loading ? '⏳ Sending...' : '📧 Send Reset Code'}
              </button>
            </form>
          ) : (
            <div className="success-message">
              <div style={{ 
                textAlign: 'center', 
                padding: '30px 20px',
                background: '#f0fdf4',
                borderRadius: '12px',
                border: '2px solid #10b981'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '15px' }}>✅</div>
                <h3 style={{ color: '#10b981', marginBottom: '10px' }}>Email Sent!</h3>
                <p style={{ color: '#666', marginBottom: '20px' }}>
                  Check your inbox for the password reset code.
                </p>
                <Link to="/reset-password" className="btn btn-primary">
                  Enter Reset Code
                </Link>
              </div>
            </div>
          )}

          <div className="auth-footer">
            <p>
              Remember your password? <Link to="/login">Login here</Link>
            </p>
            <p style={{ marginTop: '10px' }}>
              Don't have an account? <Link to="/register">Register here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;

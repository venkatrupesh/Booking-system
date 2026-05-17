import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './FeedbackForm.css';

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bookingId: '',
    rating: 5,
    category: 'general',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/feedback', formData);
      
      if (response.data.success) {
        toast.success('✅ Thank you for your feedback!');
        setFormData({
          name: '',
          email: '',
          bookingId: '',
          rating: 5,
          category: 'general',
          message: ''
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-form-container">
      <div className="feedback-header">
        <h2>💬 Share Your Feedback</h2>
        <p>Help us improve your booking experience</p>
      </div>

      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="form-row">
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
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
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Booking ID (Optional)</label>
            <input
              type="text"
              name="bookingId"
              value={formData.bookingId}
              onChange={handleChange}
              className="form-control"
              placeholder="BUS-XXXXXX"
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="form-control"
              required
            >
              <option value="general">General Feedback</option>
              <option value="booking">Booking Experience</option>
              <option value="payment">Payment Issues</option>
              <option value="service">Service Quality</option>
              <option value="technical">Technical Issues</option>
              <option value="suggestion">Suggestions</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Rating *</label>
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`star ${formData.rating >= star ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, rating: star })}
              >
                ⭐
              </button>
            ))}
            <span className="rating-text">{formData.rating} / 5</span>
          </div>
        </div>

        <div className="form-group">
          <label>Your Feedback *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="form-control"
            rows="5"
            placeholder="Tell us about your experience..."
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={loading}
        >
          {loading ? '⏳ Submitting...' : '📤 Submit Feedback'}
        </button>
      </form>
    </div>
  );
}

export default FeedbackForm;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BusTracker from '../components/BusTracker';
import FeedbackForm from '../components/FeedbackForm';
import './MyBookings.css';

function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showTracker, setShowTracker] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    
    // Mock bookings for demo - in production, fetch from API
    setTimeout(() => {
      setBookings([
        {
          bookingId: 'BUS1234567890',
          type: 'Bus',
          from: 'Mumbai',
          to: 'Pune',
          journeyDate: '2026-05-20',
          operator: 'VRL Travels',
          status: 'confirmed',
          amount: 1200,
          passengers: 2
        },
        {
          bookingId: 'BUS9876543210',
          type: 'Bus',
          from: 'Delhi',
          to: 'Jaipur',
          journeyDate: '2026-05-18',
          operator: 'KPN Travels',
          status: 'completed',
          amount: 1500,
          passengers: 1
        }
      ]);
      setLoading(false);
    }, 1000);
  }, [navigate]);

  const handleTrackBus = (booking) => {
    setSelectedBooking(booking);
    setShowTracker(true);
  };

  const handleGiveFeedback = (booking) => {
    setSelectedBooking(booking);
    setShowFeedback(true);
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  if (loading) {
    return (
      <div className="my-bookings-page">
        <div className="container">
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading your bookings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-bookings-page">
      <div className="bookings-header">
        <h1>📋 My Bookings</h1>
        <p>View and manage all your bookings</p>
      </div>

      <div className="container">
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Bookings
          </button>
          <button
            className={`filter-tab ${filter === 'confirmed' ? 'active' : ''}`}
            onClick={() => setFilter('confirmed')}
          >
            Upcoming
          </button>
          <button
            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No bookings found</h3>
            <p>Start booking your journey now!</p>
            <button onClick={() => navigate('/bus')} className="btn btn-primary">
              Book Now
            </button>
          </div>
        ) : (
          <div className="bookings-grid">
            {filteredBookings.map((booking) => (
              <div key={booking.bookingId} className="booking-card">
                <div className="booking-header-card">
                  <div className="booking-type">
                    <span className="type-icon">
                      {booking.type === 'Bus' ? '🚌' : 
                       booking.type === 'Train' ? '🚆' : 
                       booking.type === 'Flight' ? '✈️' : '🎉'}
                    </span>
                    <span className="type-text">{booking.type}</span>
                  </div>
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status === 'confirmed' ? '✓ Confirmed' : 
                     booking.status === 'completed' ? '✓ Completed' : 
                     booking.status}
                  </span>
                </div>

                <div className="booking-details">
                  <div className="booking-id">
                    <span className="label">Booking ID:</span>
                    <span className="value">{booking.bookingId}</span>
                  </div>

                  <div className="journey-info">
                    <div className="journey-route">
                      <span className="location">{booking.from}</span>
                      <span className="arrow">→</span>
                      <span className="location">{booking.to}</span>
                    </div>
                    <div className="journey-meta">
                      <span>📅 {new Date(booking.journeyDate).toLocaleDateString()}</span>
                      <span>🚌 {booking.operator}</span>
                      <span>👥 {booking.passengers} passenger(s)</span>
                    </div>
                  </div>

                  <div className="booking-amount">
                    <span className="label">Total Amount:</span>
                    <span className="amount">₹{booking.amount}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  {booking.status === 'confirmed' && booking.type === 'Bus' && (
                    <button
                      onClick={() => handleTrackBus(booking)}
                      className="btn btn-outline btn-sm"
                    >
                      📍 Track Bus
                    </button>
                  )}
                  {booking.status === 'completed' && (
                    <button
                      onClick={() => handleGiveFeedback(booking)}
                      className="btn btn-outline btn-sm"
                    >
                      ⭐ Give Feedback
                    </button>
                  )}
                  <button className="btn btn-primary btn-sm">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bus Tracker Modal */}
      {showTracker && selectedBooking && (
        <div className="modal-overlay" onClick={() => setShowTracker(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowTracker(false)}>×</button>
            <BusTracker bookingId={selectedBooking.bookingId} />
          </div>
        </div>
      )}

      {/* Feedback Form Modal */}
      {showFeedback && selectedBooking && (
        <FeedbackForm
          bookingId={selectedBooking.bookingId}
          serviceType={selectedBooking.type}
          onClose={() => setShowFeedback(false)}
        />
      )}
    </div>
  );
}

export default MyBookings;

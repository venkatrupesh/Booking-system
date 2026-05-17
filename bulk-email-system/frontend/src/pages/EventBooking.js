import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './BookingPages.css';

function EventBooking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { toast.error('Please login to book tickets'); navigate('/login'); }
    else { setIsAuthenticated(true); }
  }, [navigate]);

  const [formData, setFormData] = useState({
    city: '', eventCategory: '', eventDate: '',
    numberOfTickets: 1, ticketType: 'general',
    attendees: [{ name: '', age: '', gender: 'male', email: '' }],
    email: '', phone: '', specialRequests: ''
  });

  const [loading, setLoading] = useState(false);
  const [availableEvents, setAvailableEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const cities = ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Ahmedabad','Jaipur','Goa'];
  const categories = [
    { value: 'concert', label: '🎵 Concerts' }, { value: 'sports', label: '⚽ Sports' },
    { value: 'comedy', label: '😂 Comedy Shows' }, { value: 'festival', label: '🎪 Festivals' },
    { value: 'workshop', label: '🎓 Workshops' }, { value: 'exhibition', label: '🎨 Exhibitions' },
    { value: 'conference', label: '💼 Conferences' }
  ];
  const ticketTypes = [
    { value: 'general', label: 'General Admission', mult: 1 },
    { value: 'silver', label: 'Silver', mult: 1.5 },
    { value: 'gold', label: 'Gold', mult: 2.5 },
    { value: 'platinum', label: 'Platinum', mult: 4 },
    { value: 'vip', label: 'VIP', mult: 6 }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };
  const handleAttendeeChange = (index, field, value) => {
    const a = [...formData.attendees]; a[index][field] = value;
    setFormData({ ...formData, attendees: a });
  };
  const addAttendee = () => {
    if (formData.attendees.length < formData.numberOfTickets) {
      setFormData({ ...formData, attendees: [...formData.attendees, { name: '', age: '', gender: 'male', email: '' }] });
    }
  };

  const searchEvents = () => {
    if (!formData.city || !formData.eventCategory) { toast.error('Please select city and category'); return; }
    setLoading(true);
    setTimeout(() => {
      const eventsData = {
        concert: [
          { id: 1, name: 'Arijit Singh Live', venue: 'NSCI Dome', date: '2026-06-15', time: '19:00', price: 1500, seatsAvailable: 500, rating: 4.9, duration: '3h', artist: 'Arijit Singh' },
          { id: 2, name: 'Sunburn Festival', venue: 'Mahalaxmi Race Course', date: '2026-07-01', time: '16:00', price: 2500, seatsAvailable: 2000, rating: 4.7, duration: '8h', artist: 'Various Artists' }
        ],
        sports: [
          { id: 3, name: 'IPL Match - MI vs CSK', venue: 'Wankhede Stadium', date: '2026-06-20', time: '19:30', price: 800, seatsAvailable: 5000, rating: 4.8, duration: '4h', artist: 'Mumbai Indians' },
          { id: 4, name: 'ISL Football Final', venue: 'DY Patil Stadium', date: '2026-06-25', time: '17:00', price: 600, seatsAvailable: 3000, rating: 4.5, duration: '2h', artist: 'TBD' }
        ],
        comedy: [
          { id: 5, name: 'Zakir Khan Live', venue: 'Town Hall', date: '2026-06-10', time: '20:00', price: 999, seatsAvailable: 300, rating: 4.8, duration: '2h', artist: 'Zakir Khan' },
          { id: 6, name: 'Stand Up Comedy Night', venue: 'Canvas Laugh Club', date: '2026-06-18', time: '20:30', price: 599, seatsAvailable: 100, rating: 4.4, duration: '1.5h', artist: 'Multiple Comics' }
        ],
        festival: [
          { id: 7, name: 'Food & Music Festival', venue: 'Central Park', date: '2026-07-05', time: '12:00', price: 350, seatsAvailable: 5000, rating: 4.3, duration: '10h', artist: 'Various' }
        ],
        workshop: [
          { id: 8, name: 'Photography Masterclass', venue: 'Art Gallery', date: '2026-06-12', time: '10:00', price: 1200, seatsAvailable: 30, rating: 4.6, duration: '4h', artist: 'Expert Instructors' }
        ],
        exhibition: [
          { id: 9, name: 'Modern Art Exhibition', venue: 'National Gallery', date: '2026-06-08', time: '10:00', price: 200, seatsAvailable: 200, rating: 4.2, duration: '6h', artist: 'Various Artists' }
        ],
        conference: [
          { id: 10, name: 'Tech Summit 2026', venue: 'Convention Center', date: '2026-07-10', time: '09:00', price: 3000, seatsAvailable: 500, rating: 4.7, duration: '8h', artist: 'Industry Leaders' }
        ]
      };
      setAvailableEvents(eventsData[formData.eventCategory] || []);
      setStep(2); setLoading(false);
    }, 1000);
  };

  const getTypeMult = () => ticketTypes.find(t => t.value === formData.ticketType)?.mult || 1;

  const calculateTotal = () => {
    if (!selectedEvent) return 0;
    return Math.round(selectedEvent.price * getTypeMult()) * formData.numberOfTickets;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/bookings/event', {
        type: 'event', eventName: selectedEvent?.name, venue: selectedEvent?.venue,
        eventDate: selectedEvent?.date, city: formData.city, ticketType: formData.ticketType,
        numberOfTickets: formData.numberOfTickets, attendees: formData.attendees,
        email: formData.email, phone: formData.phone, totalAmount: calculateTotal()
      });
      if (res.data.success) {
        toast.success('🎉 Event booked successfully!');
        setTimeout(() => { setStep(1); setSelectedEvent(null); setAvailableEvents([]); }, 2000);
      }
    } catch (err) { toast.error(err.response?.data?.message || 'Booking failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="booking-page">
      {!isAuthenticated ? (
        <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}><div className="spinner"></div><p>Checking authentication...</p></div>
      ) : (
        <>
          <div className="booking-header event-header"><h1>🎉 Event Ticket Booking</h1><p>Discover and book amazing events near you</p></div>
          <div className="container">
            <div className="progress-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}><div className="step-number">1</div><div className="step-label">Browse</div></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}><div className="step-number">2</div><div className="step-label">Select Event</div></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}><div className="step-number">3</div><div className="step-label">Confirm</div></div>
            </div>

            {step === 1 && (
              <div className="card fade-in">
                <h2>🔍 Find Events</h2>
                <form className="booking-form">
                  <div className="form-row">
                    <div className="form-group"><label>City *</label>
                      <select name="city" value={formData.city} onChange={handleChange} className="form-control" required>
                        <option value="">Select City</option>{cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>Category *</label>
                      <select name="eventCategory" value={formData.eventCategory} onChange={handleChange} className="form-control" required>
                        <option value="">Select Category</option>{categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Preferred Date (Optional)</label>
                      <input type="date" name="eventDate" value={formData.eventDate} onChange={handleChange} className="form-control" min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="form-group"><label>Number of Tickets</label>
                      <input type="number" name="numberOfTickets" value={formData.numberOfTickets} onChange={handleChange} className="form-control" min="1" max="10" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Ticket Type</label>
                      <select name="ticketType" value={formData.ticketType} onChange={handleChange} className="form-control">
                        {ticketTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <button type="button" onClick={searchEvents} className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? '🔍 Searching...' : '🔍 Find Events'}
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="fade-in">
                <button onClick={() => setStep(1)} className="btn btn-outline mb-20">← Back to Search</button>
                <h2 className="mb-20">Available Events in {formData.city}</h2>
                {availableEvents.length === 0 ? (
                  <div className="card" style={{ textAlign: 'center', padding: '40px' }}><h3>No events found</h3><p>Try a different category or city</p></div>
                ) : availableEvents.map(event => (
                  <div key={event.id} className="bus-card card">
                    <div className="bus-info">
                      <div className="bus-operator"><h3>{event.name}</h3><span className="badge badge-primary">{event.duration}</span></div>
                      <div className="bus-timing">
                        <div className="time-block"><div className="time">{event.time}</div><div className="location">{event.date}</div></div>
                        <div className="duration"><div className="duration-line"></div><div className="duration-text">{event.venue}</div></div>
                        <div className="time-block"><div className="time">{event.artist}</div><div className="location">{formData.city}</div></div>
                      </div>
                      <div className="bus-details">
                        <div className="detail-item"><span>⭐ {event.rating}</span></div>
                        <div className="detail-item"><span>🎟️ {event.seatsAvailable} available</span></div>
                        <div className="price"><div className="price-label">Starting from</div><div className="price-amount">₹{Math.round(event.price * getTypeMult())}</div></div>
                      </div>
                    </div>
                    <button onClick={() => { setSelectedEvent(event); setStep(3); }} className="btn btn-primary">Book Now →</button>
                  </div>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="card fade-in">
                <button onClick={() => setStep(2)} className="btn btn-outline mb-20">← Back to Events</button>
                <h2>👥 Attendee Details</h2>
                <form onSubmit={handleSubmit}>
                  {formData.attendees.map((a, i) => (
                    <div key={i} className="passenger-section">
                      <h3>Attendee {i + 1}</h3>
                      <div className="form-row">
                        <div className="form-group"><label>Full Name *</label><input type="text" value={a.name} onChange={(e) => handleAttendeeChange(i, 'name', e.target.value)} className="form-control" placeholder="Full name" required /></div>
                        <div className="form-group"><label>Age *</label><input type="number" value={a.age} onChange={(e) => handleAttendeeChange(i, 'age', e.target.value)} className="form-control" min="1" max="120" required /></div>
                        <div className="form-group"><label>Gender</label><select value={a.gender} onChange={(e) => handleAttendeeChange(i, 'gender', e.target.value)} className="form-control"><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
                      </div>
                      <div className="form-row">
                        <div className="form-group"><label>Email</label><input type="email" value={a.email} onChange={(e) => handleAttendeeChange(i, 'email', e.target.value)} className="form-control" placeholder="attendee@email.com" /></div>
                      </div>
                    </div>
                  ))}
                  {formData.attendees.length < formData.numberOfTickets && <button type="button" onClick={addAttendee} className="btn btn-outline mb-20">+ Add Attendee</button>}

                  <h3>📧 Contact Details</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Email *</label><input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="your.email@example.com" required /></div>
                    <div className="form-group"><label>Phone *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-control" placeholder="+91 1234567890" required /></div>
                  </div>
                  <div className="form-group"><label>Special Requests (Optional)</label><textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange} className="form-control" rows="3" placeholder="Accessibility needs, group seating..."></textarea></div>

                  <div className="booking-summary">
                    <h3>💰 Booking Summary</h3>
                    <div className="summary-row"><span>Event</span><span>{selectedEvent?.name}</span></div>
                    <div className="summary-row"><span>Venue</span><span>{selectedEvent?.venue}</span></div>
                    <div className="summary-row"><span>Date & Time</span><span>{selectedEvent?.date} at {selectedEvent?.time}</span></div>
                    <div className="summary-row"><span>Ticket Type</span><span>{ticketTypes.find(t => t.value === formData.ticketType)?.label}</span></div>
                    <div className="summary-row"><span>Tickets ({formData.numberOfTickets})</span><span>₹{calculateTotal()}</span></div>
                    <div className="summary-row total"><span>Total Amount</span><span>₹{calculateTotal()}</span></div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>{loading ? '⏳ Processing...' : '✅ Confirm Booking'}</button>
                </form>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default EventBooking;

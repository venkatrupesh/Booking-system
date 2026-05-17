import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './BookingPages.css';

function MovieBooking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { toast.error('Please login to book tickets'); navigate('/login'); }
    else { setIsAuthenticated(true); }
  }, [navigate]);

  const [formData, setFormData] = useState({
    city: '', movieDate: '', numberOfSeats: 1, seatCategory: 'classic',
    snacks: 'none', foodCombo: 'none',
    attendees: [{ name: '', age: '', gender: 'male' }],
    email: '', phone: '', specialRequests: ''
  });

  const [loading, setLoading] = useState(false);
  const [availableMovies, setAvailableMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [availableShows, setAvailableShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);

  const cities = ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow'];
  const seatCategories = [
    { value: 'classic', label: 'Classic', mult: 1 },
    { value: 'prime', label: 'Prime', mult: 1.5 },
    { value: 'recliner', label: 'Recliner', mult: 2.5 },
    { value: 'imax', label: 'IMAX', mult: 2 },
    { value: '4dx', label: '4DX', mult: 3 }
  ];
  const foodCombos = [
    { value: 'none', label: 'No Food', price: 0 },
    { value: 'popcorn-small', label: 'Small Popcorn + Drink', price: 250 },
    { value: 'popcorn-large', label: 'Large Popcorn + 2 Drinks', price: 450 },
    { value: 'combo-meal', label: 'Combo Meal (Burger + Fries + Drink)', price: 550 },
    { value: 'nachos-combo', label: 'Nachos + Drink', price: 350 }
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
    if (formData.attendees.length < formData.numberOfSeats) {
      setFormData({ ...formData, attendees: [...formData.attendees, { name: '', age: '', gender: 'male' }] });
    }
  };

  const searchMovies = () => {
    if (!formData.city) { toast.error('Please select a city'); return; }
    setLoading(true);
    setTimeout(() => {
      setAvailableMovies([
        { id: 1, title: 'Pushpa 3: The Rampage', language: 'Hindi', genre: 'Action/Drama', duration: '2h 55m', rating: 4.5, certification: 'UA', price: 250 },
        { id: 2, title: 'Jawan 2', language: 'Hindi', genre: 'Action/Thriller', duration: '2h 40m', rating: 4.3, certification: 'UA', price: 300 },
        { id: 3, title: 'Robot 3.0', language: 'Tamil/Hindi', genre: 'Sci-Fi/Action', duration: '2h 50m', rating: 4.1, certification: 'UA', price: 280 },
        { id: 4, title: 'Stree 3', language: 'Hindi', genre: 'Horror/Comedy', duration: '2h 15m', rating: 4.4, certification: 'UA', price: 220 },
        { id: 5, title: 'The Kashmir Files 2', language: 'Hindi', genre: 'Drama', duration: '2h 30m', rating: 4.0, certification: 'A', price: 200 }
      ]);
      setStep(2); setLoading(false);
    }, 800);
  };

  const selectMovie = (movie) => {
    setSelectedMovie(movie);
    setAvailableShows([
      { id: 1, theater: 'PVR Cinemas - Phoenix Mall', showTime: '09:30 AM', format: '2D', available: 120 },
      { id: 2, theater: 'PVR Cinemas - Phoenix Mall', showTime: '01:00 PM', format: 'IMAX 3D', available: 45 },
      { id: 3, theater: 'INOX - Inorbit Mall', showTime: '04:30 PM', format: '2D', available: 80 },
      { id: 4, theater: 'INOX - Inorbit Mall', showTime: '07:45 PM', format: '4DX', available: 30 },
      { id: 5, theater: 'Cinepolis - Viviana Mall', showTime: '10:15 PM', format: '2D', available: 95 }
    ]);
    setStep(3);
  };

  const selectShow = (show) => {
    setSelectedShow(show);
    setStep(4);
  };

  const getCatMult = () => seatCategories.find(s => s.value === formData.seatCategory)?.mult || 1;
  const getFoodPrice = () => foodCombos.find(f => f.value === formData.foodCombo)?.price || 0;

  const calculateTotal = () => {
    if (!selectedMovie) return 0;
    let t = Math.round(selectedMovie.price * getCatMult()) * formData.numberOfSeats;
    t += getFoodPrice() * formData.numberOfSeats;
    return t;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/bookings/movie', {
        type: 'movie', movieTitle: selectedMovie?.title, theater: selectedShow?.theater,
        showTime: selectedShow?.showTime, format: selectedShow?.format, city: formData.city,
        seatCategory: formData.seatCategory, numberOfSeats: formData.numberOfSeats,
        attendees: formData.attendees, email: formData.email, phone: formData.phone,
        foodCombo: formData.foodCombo, totalAmount: calculateTotal()
      });
      if (res.data.success) {
        toast.success('🎉 Movie tickets booked!');
        setTimeout(() => { setStep(1); setSelectedMovie(null); setSelectedShow(null); setAvailableMovies([]); }, 2000);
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
          <div className="booking-header movie-header"><h1>🎬 Movie Ticket Booking</h1><p>Book tickets for the latest blockbusters</p></div>
          <div className="container">
            <div className="progress-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}><div className="step-number">1</div><div className="step-label">City</div></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}><div className="step-number">2</div><div className="step-label">Movie</div></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}><div className="step-number">3</div><div className="step-label">Showtime</div></div>
              <div className={`step ${step >= 4 ? 'active' : ''}`}><div className="step-number">4</div><div className="step-label">Confirm</div></div>
            </div>

            {/* Step 1: Select City */}
            {step === 1 && (
              <div className="card fade-in">
                <h2>📍 Select City & Date</h2>
                <form className="booking-form">
                  <div className="form-row">
                    <div className="form-group"><label>City *</label>
                      <select name="city" value={formData.city} onChange={handleChange} className="form-control" required>
                        <option value="">Select City</option>{cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>Date</label>
                      <input type="date" name="movieDate" value={formData.movieDate} onChange={handleChange} className="form-control" min={new Date().toISOString().split('T')[0]} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Number of Seats</label>
                      <input type="number" name="numberOfSeats" value={formData.numberOfSeats} onChange={handleChange} className="form-control" min="1" max="10" />
                    </div>
                    <div className="form-group"><label>Seat Category</label>
                      <select name="seatCategory" value={formData.seatCategory} onChange={handleChange} className="form-control">
                        {seatCategories.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <button type="button" onClick={searchMovies} className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? '🔍 Searching...' : '🎬 Browse Movies'}
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Select Movie */}
            {step === 2 && (
              <div className="fade-in">
                <button onClick={() => setStep(1)} className="btn btn-outline mb-20">← Back</button>
                <h2 className="mb-20">Now Showing in {formData.city}</h2>
                {availableMovies.map(movie => (
                  <div key={movie.id} className="bus-card card">
                    <div className="bus-info">
                      <div className="bus-operator"><h3>{movie.title}</h3><span className="badge badge-primary">{movie.certification}</span><span className="badge badge-secondary">{movie.language}</span></div>
                      <div className="bus-details">
                        <div className="detail-item"><span>🎭 {movie.genre}</span></div>
                        <div className="detail-item"><span>⏱️ {movie.duration}</span></div>
                        <div className="detail-item"><span>⭐ {movie.rating}</span></div>
                        <div className="price"><div className="price-label">Starting from</div><div className="price-amount">₹{Math.round(movie.price * getCatMult())}</div></div>
                      </div>
                    </div>
                    <button onClick={() => selectMovie(movie)} className="btn btn-primary">Select →</button>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3: Select Showtime */}
            {step === 3 && (
              <div className="fade-in">
                <button onClick={() => setStep(2)} className="btn btn-outline mb-20">← Back to Movies</button>
                <h2 className="mb-20">Showtimes for {selectedMovie?.title}</h2>
                {availableShows.map(show => (
                  <div key={show.id} className="bus-card card">
                    <div className="bus-info">
                      <div className="bus-operator"><h3>{show.theater}</h3><span className="badge badge-primary">{show.format}</span></div>
                      <div className="bus-details">
                        <div className="detail-item"><span>🕐 {show.showTime}</span></div>
                        <div className="detail-item"><span>💺 {show.available} seats</span></div>
                      </div>
                    </div>
                    <button onClick={() => selectShow(show)} className="btn btn-primary">Book This Show →</button>
                  </div>
                ))}
              </div>
            )}

            {/* Step 4: Confirm & Pay */}
            {step === 4 && (
              <div className="card fade-in">
                <button onClick={() => setStep(3)} className="btn btn-outline mb-20">← Back to Showtimes</button>
                <h2>👥 Guest Details</h2>
                <form onSubmit={handleSubmit}>
                  {formData.attendees.map((a, i) => (
                    <div key={i} className="passenger-section">
                      <h3>Guest {i + 1}</h3>
                      <div className="form-row">
                        <div className="form-group"><label>Name *</label><input type="text" value={a.name} onChange={(e) => handleAttendeeChange(i, 'name', e.target.value)} className="form-control" placeholder="Full name" required /></div>
                        <div className="form-group"><label>Age *</label><input type="number" value={a.age} onChange={(e) => handleAttendeeChange(i, 'age', e.target.value)} className="form-control" min="1" max="120" required /></div>
                        <div className="form-group"><label>Gender</label><select value={a.gender} onChange={(e) => handleAttendeeChange(i, 'gender', e.target.value)} className="form-control"><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
                      </div>
                    </div>
                  ))}
                  {formData.attendees.length < formData.numberOfSeats && <button type="button" onClick={addAttendee} className="btn btn-outline mb-20">+ Add Guest</button>}

                  <h3>🍿 Food & Beverages</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Food Combo (per person)</label>
                      <select name="foodCombo" value={formData.foodCombo} onChange={handleChange} className="form-control">
                        {foodCombos.map(f => <option key={f.value} value={f.value}>{f.label}{f.price > 0 ? ` (₹${f.price})` : ''}</option>)}
                      </select>
                    </div>
                  </div>

                  <h3>📧 Contact Details</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Email *</label><input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="your.email@example.com" required /></div>
                    <div className="form-group"><label>Phone *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-control" placeholder="+91 1234567890" required /></div>
                  </div>
                  <div className="form-group"><label>Special Requests (Optional)</label><textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange} className="form-control" rows="3" placeholder="Wheelchair access, etc."></textarea></div>

                  <div className="booking-summary">
                    <h3>💰 Booking Summary</h3>
                    <div className="summary-row"><span>Movie</span><span>{selectedMovie?.title}</span></div>
                    <div className="summary-row"><span>Theater</span><span>{selectedShow?.theater}</span></div>
                    <div className="summary-row"><span>Show</span><span>{selectedShow?.showTime} ({selectedShow?.format})</span></div>
                    <div className="summary-row"><span>Seats ({formData.numberOfSeats} × {seatCategories.find(s => s.value === formData.seatCategory)?.label})</span><span>₹{Math.round(selectedMovie?.price * getCatMult()) * formData.numberOfSeats}</span></div>
                    {formData.foodCombo !== 'none' && <div className="summary-row"><span>Food & Beverages</span><span>₹{getFoodPrice() * formData.numberOfSeats}</span></div>}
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

export default MovieBooking;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './BookingPages.css';

function FlightBooking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { toast.error('Please login to book tickets'); navigate('/login'); }
    else { setIsAuthenticated(true); }
  }, [navigate]);

  const [formData, setFormData] = useState({
    from: '', to: '', journeyDate: '', returnDate: '', tripType: 'one-way',
    cabinClass: 'economy', numberOfPassengers: 1, directFlight: false,
    passengers: [{ name: '', age: '', gender: 'male', passportNumber: '', nationality: 'Indian' }],
    email: '', phone: '', insurance: false, mealPreference: 'none',
    seatPreference: 'no-preference', baggageExtra: false, specialRequests: ''
  });

  const [loading, setLoading] = useState(false);
  const [availableFlights, setAvailableFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);

  const cities = [
    'Mumbai (BOM)', 'Delhi (DEL)', 'Bangalore (BLR)', 'Hyderabad (HYD)', 'Chennai (MAA)',
    'Kolkata (CCU)', 'Pune (PNQ)', 'Ahmedabad (AMD)', 'Jaipur (JAI)', 'Goa (GOI)',
    'Kochi (COK)', 'Lucknow (LKO)', 'Chandigarh (IXC)', 'Indore (IDR)'
  ];
  const cabinClasses = [
    { value: 'economy', label: 'Economy' }, { value: 'premium-economy', label: 'Premium Economy' },
    { value: 'business', label: 'Business' }, { value: 'first', label: 'First Class' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };
  const handlePassengerChange = (index, field, value) => {
    const p = [...formData.passengers]; p[index][field] = value;
    setFormData({ ...formData, passengers: p });
  };
  const addPassenger = () => {
    if (formData.passengers.length < formData.numberOfPassengers) {
      setFormData({ ...formData, passengers: [...formData.passengers, { name: '', age: '', gender: 'male', passportNumber: '', nationality: 'Indian' }] });
    }
  };

  const searchFlights = () => {
    if (!formData.from || !formData.to || !formData.journeyDate) { toast.error('Please fill all required fields'); return; }
    if (formData.from === formData.to) { toast.error('Source and destination cannot be same'); return; }
    setLoading(true);
    setTimeout(() => {
      setAvailableFlights([
        { id: 1, airline: 'IndiGo', flightNo: '6E-2145', departure: '06:30', arrival: '08:45', duration: '2h 15m', price: 4500, seatsAvailable: 32, rating: 4.4, stops: 'Non-stop' },
        { id: 2, airline: 'Air India', flightNo: 'AI-806', departure: '09:15', arrival: '11:50', duration: '2h 35m', price: 5200, seatsAvailable: 18, rating: 4.2, stops: 'Non-stop' },
        { id: 3, airline: 'Vistara', flightNo: 'UK-945', departure: '14:00', arrival: '17:10', duration: '3h 10m', price: 3800, seatsAvailable: 45, rating: 4.6, stops: '1 Stop' },
        { id: 4, airline: 'SpiceJet', flightNo: 'SG-312', departure: '19:45', arrival: '22:00', duration: '2h 15m', price: 3200, seatsAvailable: 55, rating: 4.1, stops: 'Non-stop' }
      ]);
      setStep(2); setLoading(false);
    }, 1200);
  };

  const classMult = { economy: 1, 'premium-economy': 1.6, business: 3, first: 5 };
  const getPrice = (base) => Math.round(base * (classMult[formData.cabinClass] || 1));

  const calculateTotal = () => {
    if (!selectedFlight) return 0;
    let t = getPrice(selectedFlight.price) * formData.numberOfPassengers;
    if (formData.insurance) t += 299 * formData.numberOfPassengers;
    if (formData.baggageExtra) t += 500 * formData.numberOfPassengers;
    if (formData.mealPreference !== 'none') t += 350 * formData.numberOfPassengers;
    return t;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/bookings/flight', {
        type: 'flight', from: formData.from, to: formData.to, journeyDate: formData.journeyDate,
        airline: selectedFlight?.airline, flightNo: selectedFlight?.flightNo, cabinClass: formData.cabinClass,
        passengers: formData.passengers, email: formData.email, phone: formData.phone,
        insurance: formData.insurance, baggageExtra: formData.baggageExtra, totalAmount: calculateTotal()
      });
      if (res.data.success) {
        toast.success('🎉 Flight booked successfully!');
        setTimeout(() => { setStep(1); setSelectedFlight(null); setAvailableFlights([]); }, 2000);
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
          <div className="booking-header flight-header"><h1>✈️ Flight Ticket Booking</h1><p>Find and book the best flights at lowest fares</p></div>
          <div className="container">
            <div className="progress-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}><div className="step-number">1</div><div className="step-label">Search</div></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}><div className="step-number">2</div><div className="step-label">Select Flight</div></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}><div className="step-number">3</div><div className="step-label">Confirm</div></div>
            </div>

            {step === 1 && (
              <div className="card fade-in">
                <h2>🔍 Search Flights</h2>
                <form className="booking-form">
                  <div className="form-row">
                    <div className="form-group"><label>Trip Type</label>
                      <div className="radio-group">
                        <label className="radio-label"><input type="radio" name="tripType" value="one-way" checked={formData.tripType === 'one-way'} onChange={handleChange} /> One Way</label>
                        <label className="radio-label"><input type="radio" name="tripType" value="round-trip" checked={formData.tripType === 'round-trip'} onChange={handleChange} /> Round Trip</label>
                      </div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>From Airport *</label>
                      <select name="from" value={formData.from} onChange={handleChange} className="form-control" required>
                        <option value="">Select Airport</option>{cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>To Airport *</label>
                      <select name="to" value={formData.to} onChange={handleChange} className="form-control" required>
                        <option value="">Select Airport</option>{cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Departure Date *</label>
                      <input type="date" name="journeyDate" value={formData.journeyDate} onChange={handleChange} className="form-control" min={new Date().toISOString().split('T')[0]} required />
                    </div>
                    {formData.tripType === 'round-trip' && (
                      <div className="form-group"><label>Return Date</label>
                        <input type="date" name="returnDate" value={formData.returnDate} onChange={handleChange} className="form-control" min={formData.journeyDate} />
                      </div>
                    )}
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Cabin Class *</label>
                      <select name="cabinClass" value={formData.cabinClass} onChange={handleChange} className="form-control">
                        {cabinClasses.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>Passengers</label>
                      <input type="number" name="numberOfPassengers" value={formData.numberOfPassengers} onChange={handleChange} className="form-control" min="1" max="9" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label"><input type="checkbox" name="directFlight" checked={formData.directFlight} onChange={handleChange} /> Direct flights only</label>
                  </div>
                  <button type="button" onClick={searchFlights} className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? '🔍 Searching...' : '🔍 Search Flights'}
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="fade-in">
                <button onClick={() => setStep(1)} className="btn btn-outline mb-20">← Back to Search</button>
                <h2 className="mb-20">Available Flights</h2>
                {availableFlights.map(flight => (
                  <div key={flight.id} className="bus-card card">
                    <div className="bus-info">
                      <div className="bus-operator"><h3>{flight.airline}</h3><span className="badge badge-primary">{flight.flightNo}</span><span className="badge badge-secondary">{flight.stops}</span></div>
                      <div className="bus-timing">
                        <div className="time-block"><div className="time">{flight.departure}</div><div className="location">{formData.from}</div></div>
                        <div className="duration"><div className="duration-line"></div><div className="duration-text">{flight.duration}</div></div>
                        <div className="time-block"><div className="time">{flight.arrival}</div><div className="location">{formData.to}</div></div>
                      </div>
                      <div className="bus-details">
                        <div className="detail-item"><span>⭐ {flight.rating}</span></div>
                        <div className="detail-item"><span>💺 {flight.seatsAvailable} seats</span></div>
                        <div className="price"><div className="price-label">Starting from</div><div className="price-amount">₹{getPrice(flight.price)}</div></div>
                      </div>
                    </div>
                    <button onClick={() => { setSelectedFlight(flight); setStep(3); }} className="btn btn-primary">Select Flight →</button>
                  </div>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="card fade-in">
                <button onClick={() => setStep(2)} className="btn btn-outline mb-20">← Back to Flight Selection</button>
                <h2>👥 Passenger Details</h2>
                <form onSubmit={handleSubmit}>
                  {formData.passengers.map((p, i) => (
                    <div key={i} className="passenger-section">
                      <h3>Passenger {i + 1}</h3>
                      <div className="form-row">
                        <div className="form-group"><label>Full Name (as per ID) *</label><input type="text" value={p.name} onChange={(e) => handlePassengerChange(i, 'name', e.target.value)} className="form-control" placeholder="Full name" required /></div>
                        <div className="form-group"><label>Age *</label><input type="number" value={p.age} onChange={(e) => handlePassengerChange(i, 'age', e.target.value)} className="form-control" min="1" max="120" required /></div>
                        <div className="form-group"><label>Gender *</label><select value={p.gender} onChange={(e) => handlePassengerChange(i, 'gender', e.target.value)} className="form-control"><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
                      </div>
                      <div className="form-row">
                        <div className="form-group"><label>Nationality *</label><input type="text" value={p.nationality} onChange={(e) => handlePassengerChange(i, 'nationality', e.target.value)} className="form-control" required /></div>
                        <div className="form-group"><label>Passport / Aadhar No.</label><input type="text" value={p.passportNumber} onChange={(e) => handlePassengerChange(i, 'passportNumber', e.target.value)} className="form-control" placeholder="ID Number" /></div>
                      </div>
                    </div>
                  ))}
                  {formData.passengers.length < formData.numberOfPassengers && <button type="button" onClick={addPassenger} className="btn btn-outline mb-20">+ Add Passenger</button>}

                  <h3>✨ Add-ons</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Seat Preference</label>
                      <select name="seatPreference" value={formData.seatPreference} onChange={handleChange} className="form-control">
                        <option value="no-preference">No Preference</option><option value="window">Window</option><option value="aisle">Aisle</option><option value="middle">Middle</option>
                      </select>
                    </div>
                    <div className="form-group"><label>Meal Preference</label>
                      <select name="mealPreference" value={formData.mealPreference} onChange={handleChange} className="form-control">
                        <option value="none">No Meal</option><option value="veg">Vegetarian (₹350)</option><option value="non-veg">Non-Veg (₹350)</option><option value="jain">Jain (₹350)</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group"><label className="checkbox-label"><input type="checkbox" name="baggageExtra" checked={formData.baggageExtra} onChange={handleChange} /> Extra Baggage +15kg (₹500/person)</label></div>

                  <h3>📧 Contact Details</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Email *</label><input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="your.email@example.com" required /></div>
                    <div className="form-group"><label>Phone *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-control" placeholder="+91 1234567890" required /></div>
                  </div>

                  <div className="form-group"><label className="checkbox-label"><input type="checkbox" name="insurance" checked={formData.insurance} onChange={handleChange} /> Add Flight Insurance (₹299/person)</label></div>
                  <div className="form-group"><label>Special Requests (Optional)</label><textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange} className="form-control" rows="3" placeholder="Wheelchair, special assistance..."></textarea></div>

                  <div className="booking-summary">
                    <h3>💰 Booking Summary</h3>
                    <div className="summary-row"><span>Flight</span><span>{selectedFlight?.airline} ({selectedFlight?.flightNo})</span></div>
                    <div className="summary-row"><span>Class</span><span>{cabinClasses.find(c => c.value === formData.cabinClass)?.label}</span></div>
                    <div className="summary-row"><span>Base Fare ({formData.numberOfPassengers} pax)</span><span>₹{getPrice(selectedFlight?.price || 0) * formData.numberOfPassengers}</span></div>
                    {formData.mealPreference !== 'none' && <div className="summary-row"><span>Meals</span><span>₹{350 * formData.numberOfPassengers}</span></div>}
                    {formData.baggageExtra && <div className="summary-row"><span>Extra Baggage</span><span>₹{500 * formData.numberOfPassengers}</span></div>}
                    {formData.insurance && <div className="summary-row"><span>Insurance</span><span>₹{299 * formData.numberOfPassengers}</span></div>}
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

export default FlightBooking;

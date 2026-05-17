import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './BookingPages.css';

function TrainBooking() {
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
    trainClass: 'sleeper', quota: 'general', numberOfPassengers: 1,
    passengers: [{ name: '', age: '', gender: 'male', berth: 'no-preference', idType: 'aadhar', idNumber: '' }],
    email: '', phone: '', insurance: false, mealPreference: 'none', specialRequests: ''
  });

  const [loading, setLoading] = useState(false);
  const [availableTrains, setAvailableTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);

  const cities = ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow','Patna','Bhopal','Varanasi','Goa'];
  const trainClasses = [
    { value: 'sleeper', label: 'Sleeper (SL)' }, { value: '3ac', label: 'Third AC (3A)' },
    { value: '2ac', label: 'Second AC (2A)' }, { value: '1ac', label: 'First AC (1A)' },
    { value: 'cc', label: 'Chair Car (CC)' }, { value: '2s', label: 'Second Sitting (2S)' }
  ];
  const quotas = [
    { value: 'general', label: 'General' }, { value: 'ladies', label: 'Ladies' },
    { value: 'tatkal', label: 'Tatkal' }, { value: 'senior-citizen', label: 'Senior Citizen' }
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
      setFormData({ ...formData, passengers: [...formData.passengers, { name: '', age: '', gender: 'male', berth: 'no-preference', idType: 'aadhar', idNumber: '' }] });
    }
  };

  const searchTrains = () => {
    if (!formData.from || !formData.to || !formData.journeyDate) { toast.error('Please fill all required fields'); return; }
    if (formData.from === formData.to) { toast.error('Source and destination cannot be same'); return; }
    setLoading(true);
    setTimeout(() => {
      setAvailableTrains([
        { id: 1, name: 'Rajdhani Express', number: '12951', departure: '16:25', arrival: '08:15', duration: '15h 50m', price: 1850, seatsAvailable: 42, rating: 4.7, type: 'Superfast', days: 'Daily' },
        { id: 2, name: 'Shatabdi Express', number: '12009', departure: '06:00', arrival: '12:30', duration: '6h 30m', price: 1200, seatsAvailable: 65, rating: 4.5, type: 'Superfast', days: 'Except Sun' },
        { id: 3, name: 'Duronto Express', number: '12213', departure: '23:15', arrival: '13:45', duration: '14h 30m', price: 950, seatsAvailable: 120, rating: 4.3, type: 'Express', days: 'Mon, Wed, Fri' }
      ]);
      setStep(2); setLoading(false);
    }, 1200);
  };

  const classMult = { sleeper: 1, '3ac': 1.8, '2ac': 2.5, '1ac': 3.5, cc: 1.3, '2s': 0.6 };
  const getPrice = (base) => Math.round(base * (classMult[formData.trainClass] || 1));

  const calculateTotal = () => {
    if (!selectedTrain) return 0;
    let t = getPrice(selectedTrain.price) * formData.numberOfPassengers;
    if (formData.insurance) t += 35 * formData.numberOfPassengers;
    if (formData.mealPreference !== 'none') t += 150 * formData.numberOfPassengers;
    return t;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/bookings/train', {
        type: 'train', from: formData.from, to: formData.to, journeyDate: formData.journeyDate,
        trainName: selectedTrain?.name, trainNumber: selectedTrain?.number, trainClass: formData.trainClass,
        quota: formData.quota, passengers: formData.passengers, email: formData.email, phone: formData.phone,
        insurance: formData.insurance, mealPreference: formData.mealPreference, totalAmount: calculateTotal()
      });
      if (res.data.success) {
        toast.success('🎉 Train booked successfully!');
        setTimeout(() => { setStep(1); setSelectedTrain(null); setAvailableTrains([]); }, 2000);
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
          <div className="booking-header train-header"><h1>🚆 Train Ticket Booking</h1><p>Book your train tickets across India with ease</p></div>
          <div className="container">
            <div className="progress-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}><div className="step-number">1</div><div className="step-label">Search</div></div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}><div className="step-number">2</div><div className="step-label">Select Train</div></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}><div className="step-number">3</div><div className="step-label">Confirm</div></div>
            </div>

            {step === 1 && (
              <div className="card fade-in">
                <h2>🔍 Search Trains</h2>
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
                    <div className="form-group"><label>From Station *</label>
                      <select name="from" value={formData.from} onChange={handleChange} className="form-control" required>
                        <option value="">Select Station</option>{cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>To Station *</label>
                      <select name="to" value={formData.to} onChange={handleChange} className="form-control" required>
                        <option value="">Select Station</option>{cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Journey Date *</label>
                      <input type="date" name="journeyDate" value={formData.journeyDate} onChange={handleChange} className="form-control" min={new Date().toISOString().split('T')[0]} required />
                    </div>
                    {formData.tripType === 'round-trip' && (
                      <div className="form-group"><label>Return Date</label>
                        <input type="date" name="returnDate" value={formData.returnDate} onChange={handleChange} className="form-control" min={formData.journeyDate} />
                      </div>
                    )}
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Class *</label>
                      <select name="trainClass" value={formData.trainClass} onChange={handleChange} className="form-control">
                        {trainClasses.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>Quota</label>
                      <select name="quota" value={formData.quota} onChange={handleChange} className="form-control">
                        {quotas.map(q => <option key={q.value} value={q.value}>{q.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Number of Passengers</label>
                      <input type="number" name="numberOfPassengers" value={formData.numberOfPassengers} onChange={handleChange} className="form-control" min="1" max="6" />
                    </div>
                  </div>
                  <button type="button" onClick={searchTrains} className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? '🔍 Searching...' : '🔍 Search Trains'}
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="fade-in">
                <button onClick={() => setStep(1)} className="btn btn-outline mb-20">← Back to Search</button>
                <h2 className="mb-20">Available Trains</h2>
                {availableTrains.map(train => (
                  <div key={train.id} className="bus-card card">
                    <div className="bus-info">
                      <div className="bus-operator"><h3>{train.name}</h3><span className="badge badge-primary">#{train.number}</span><span className="badge badge-secondary">{train.type}</span></div>
                      <div className="bus-timing">
                        <div className="time-block"><div className="time">{train.departure}</div><div className="location">{formData.from}</div></div>
                        <div className="duration"><div className="duration-line"></div><div className="duration-text">{train.duration}</div></div>
                        <div className="time-block"><div className="time">{train.arrival}</div><div className="location">{formData.to}</div></div>
                      </div>
                      <div className="bus-details">
                        <div className="detail-item"><span>⭐ {train.rating}</span></div>
                        <div className="detail-item"><span>💺 {train.seatsAvailable} seats</span></div>
                        <div className="detail-item"><span>📅 {train.days}</span></div>
                        <div className="price"><div className="price-label">Starting from</div><div className="price-amount">₹{getPrice(train.price)}</div></div>
                      </div>
                    </div>
                    <button onClick={() => { setSelectedTrain(train); setStep(3); }} className="btn btn-primary">Select Train →</button>
                  </div>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="card fade-in">
                <button onClick={() => setStep(2)} className="btn btn-outline mb-20">← Back to Train Selection</button>
                <h2>👥 Passenger Details</h2>
                <form onSubmit={handleSubmit}>
                  {formData.passengers.map((p, i) => (
                    <div key={i} className="passenger-section">
                      <h3>Passenger {i + 1}</h3>
                      <div className="form-row">
                        <div className="form-group"><label>Full Name *</label><input type="text" value={p.name} onChange={(e) => handlePassengerChange(i, 'name', e.target.value)} className="form-control" placeholder="As per ID proof" required /></div>
                        <div className="form-group"><label>Age *</label><input type="number" value={p.age} onChange={(e) => handlePassengerChange(i, 'age', e.target.value)} className="form-control" min="1" max="120" required /></div>
                        <div className="form-group"><label>Gender *</label><select value={p.gender} onChange={(e) => handlePassengerChange(i, 'gender', e.target.value)} className="form-control"><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
                      </div>
                      <div className="form-row">
                        <div className="form-group"><label>Berth Preference</label><select value={p.berth} onChange={(e) => handlePassengerChange(i, 'berth', e.target.value)} className="form-control"><option value="no-preference">No Preference</option><option value="lower">Lower</option><option value="middle">Middle</option><option value="upper">Upper</option><option value="side-lower">Side Lower</option><option value="side-upper">Side Upper</option></select></div>
                        <div className="form-group"><label>ID Type *</label><select value={p.idType} onChange={(e) => handlePassengerChange(i, 'idType', e.target.value)} className="form-control"><option value="aadhar">Aadhar Card</option><option value="pan">PAN Card</option><option value="passport">Passport</option></select></div>
                        <div className="form-group"><label>ID Number *</label><input type="text" value={p.idNumber} onChange={(e) => handlePassengerChange(i, 'idNumber', e.target.value)} className="form-control" placeholder="Enter ID number" required /></div>
                      </div>
                    </div>
                  ))}
                  {formData.passengers.length < formData.numberOfPassengers && <button type="button" onClick={addPassenger} className="btn btn-outline mb-20">+ Add Passenger</button>}

                  <h3>🍽️ Preferences</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Meal Preference</label><select name="mealPreference" value={formData.mealPreference} onChange={handleChange} className="form-control"><option value="none">No Meal</option><option value="veg">Vegetarian (₹150)</option><option value="non-veg">Non-Veg (₹150)</option><option value="jain">Jain (₹150)</option></select></div>
                  </div>

                  <h3>📧 Contact Details</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Email *</label><input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="your.email@example.com" required /></div>
                    <div className="form-group"><label>Phone *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-control" placeholder="+91 1234567890" required /></div>
                  </div>

                  <div className="form-group"><label className="checkbox-label"><input type="checkbox" name="insurance" checked={formData.insurance} onChange={handleChange} /> Add Travel Insurance (₹35/passenger)</label></div>
                  <div className="form-group"><label>Special Requests (Optional)</label><textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange} className="form-control" rows="3" placeholder="Any special requirements..."></textarea></div>

                  <div className="booking-summary">
                    <h3>💰 Booking Summary</h3>
                    <div className="summary-row"><span>Train</span><span>{selectedTrain?.name} (#{selectedTrain?.number})</span></div>
                    <div className="summary-row"><span>Class</span><span>{trainClasses.find(t => t.value === formData.trainClass)?.label}</span></div>
                    <div className="summary-row"><span>Base Fare ({formData.numberOfPassengers} pax)</span><span>₹{getPrice(selectedTrain?.price || 0) * formData.numberOfPassengers}</span></div>
                    {formData.mealPreference !== 'none' && <div className="summary-row"><span>Meals</span><span>₹{150 * formData.numberOfPassengers}</span></div>}
                    {formData.insurance && <div className="summary-row"><span>Insurance</span><span>₹{35 * formData.numberOfPassengers}</span></div>}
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

export default TrainBooking;

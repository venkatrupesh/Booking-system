import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './BookingPages.css';

function BusBooking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login to book tickets');
      navigate('/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [navigate]);
  const [formData, setFormData] = useState({
    // Journey Details
    from: '',
    to: '',
    journeyDate: '',
    returnDate: '',
    tripType: 'one-way',
    
    // Bus Selection
    busType: '',
    busOperator: '',
    seatType: 'sleeper',
    numberOfSeats: 1,
    boardingPoint: '',
    droppingPoint: '',
    
    // Passenger Details
    passengers: [{
      name: '',
      age: '',
      gender: 'male',
      seatNumber: ''
    }],
    
    // Contact Details
    email: '',
    phone: '',
    
    // Additional
    insurance: false,
    specialRequests: ''
  });

  const [loading, setLoading] = useState(false);
  const [availableBuses, setAvailableBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
    'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
  ];

  const busOperators = [
    'RedBus Express', 'VRL Travels', 'SRS Travels', 'Orange Travels',
    'Parveen Travels', 'Neeta Travels', 'KPN Travels'
  ];

  const boardingPoints = {
    'Mumbai': ['Dadar', 'Borivali', 'Thane', 'Andheri', 'Kurla'],
    'Delhi': ['Kashmere Gate', 'Anand Vihar', 'Majnu Ka Tilla', 'ISBT'],
    'Bangalore': ['Majestic', 'Silk Board', 'Electronic City', 'Whitefield'],
    'Hyderabad': ['MGBS', 'Jubilee Bus Station', 'Secunderabad', 'Kukatpally'],
    'Chennai': ['CMBT', 'Koyambedu', 'T Nagar', 'Anna Nagar'],
    'Kolkata': ['Esplanade', 'Howrah', 'Sealdah', 'Salt Lake'],
    'Pune': ['Swargate', 'Wakad', 'Hinjewadi', 'Shivaji Nagar'],
    'Ahmedabad': ['Geeta Mandir', 'Kalupur', 'Maninagar', 'Paldi'],
    'Jaipur': ['Sindhi Camp', 'Narayan Singh Circle', 'Ajmer Road', 'Vaishali Nagar'],
    'Lucknow': ['Alambagh', 'Charbagh', 'Gomti Nagar', 'Hazratganj']
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handlePassengerChange = (index, field, value) => {
    const newPassengers = [...formData.passengers];
    newPassengers[index][field] = value;
    setFormData({ ...formData, passengers: newPassengers });
  };

  const addPassenger = () => {
    if (formData.passengers.length < formData.numberOfSeats) {
      setFormData({
        ...formData,
        passengers: [...formData.passengers, { name: '', age: '', gender: 'male', seatNumber: '' }]
      });
    }
  };

  const searchBuses = async () => {
    if (!formData.from || !formData.to || !formData.journeyDate) {
      toast.error('Please fill all required fields');
      return;
    }

    setLoading(true);
    
    try {
      // Call real API for bus schedules
      const response = await axios.post('http://localhost:5000/api/travel/search-buses', {
        from: formData.from,
        to: formData.to,
        date: formData.journeyDate
      });
      
      if (response.data.success) {
        setAvailableBuses(response.data.data.buses);
        setStep(2);
        toast.success(`Found ${response.data.data.buses.length} buses!`);
      }
    } catch (error) {
      toast.error('Failed to fetch bus schedules');
      console.error('Bus search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectBus = (bus) => {
    setSelectedBus(bus);
    setFormData({
      ...formData,
      busOperator: bus.operator,
      busType: bus.type
    });
    setStep(3);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Prepare booking data
      const bookingData = {
        from: formData.from,
        to: formData.to,
        journeyDate: formData.journeyDate,
        busOperator: selectedBus?.operator || '',
        seatType: formData.seatType,
        numberOfSeats: formData.numberOfSeats,
        boardingPoint: formData.boardingPoint,
        droppingPoint: formData.droppingPoint,
        passengers: formData.passengers,
        email: formData.email,
        phone: formData.phone,
        insurance: formData.insurance,
        specialRequests: formData.specialRequests,
        totalAmount: calculateTotal()
      };

      const response = await axios.post('http://localhost:5000/api/bookings/bus', bookingData);
      
      if (response.data.success) {
        toast.success('🎉 Bus booked successfully! Check your email for confirmation.');
        
        // Reset form
        setTimeout(() => {
          setStep(1);
          setFormData({
            from: '',
            to: '',
            journeyDate: '',
            returnDate: '',
            tripType: 'one-way',
            busType: '',
            busOperator: '',
            seatType: 'sleeper',
            numberOfSeats: 1,
            boardingPoint: '',
            droppingPoint: '',
            passengers: [{ name: '', age: '', gender: 'male', seatNumber: '' }],
            email: '',
            phone: '',
            insurance: false,
            specialRequests: ''
          });
          setSelectedBus(null);
          setAvailableBuses([]);
        }, 2000);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  // Calculate total amount
  const calculateTotal = () => {
    if (!selectedBus) return 0;
    let total = selectedBus.price * formData.numberOfSeats;
    if (formData.insurance) {
      total += 50 * formData.numberOfSeats;
    }
    return total;
  };

  return (
    <div className="booking-page">
      {!isAuthenticated ? (
        <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
          <div className="spinner"></div>
          <p>Checking authentication...</p>
        </div>
      ) : (
        <>
          <div className="booking-header">
            <h1>🚌 Bus Ticket Booking</h1>
            <p>Book your bus tickets with ease and comfort</p>
          </div>

          <div className="container">
        {/* Progress Steps */}
        <div className="progress-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Search</div>
          </div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Select Bus</div>
          </div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Confirm</div>
          </div>
        </div>

        {/* Step 1: Search Form */}
        {step === 1 && (
          <div className="card fade-in">
            <h2>🔍 Search Buses</h2>
            <form className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Trip Type</label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="tripType"
                        value="one-way"
                        checked={formData.tripType === 'one-way'}
                        onChange={handleChange}
                      />
                      One Way
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="tripType"
                        value="round-trip"
                        checked={formData.tripType === 'round-trip'}
                        onChange={handleChange}
                      />
                      Round Trip
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>From City *</label>
                  <select
                    name="from"
                    value={formData.from}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select City</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>To City *</label>
                  <select
                    name="to"
                    value={formData.to}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select City</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Journey Date *</label>
                  <input
                    type="date"
                    name="journeyDate"
                    value={formData.journeyDate}
                    onChange={handleChange}
                    className="form-control"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                {formData.tripType === 'round-trip' && (
                  <div className="form-group">
                    <label>Return Date</label>
                    <input
                      type="date"
                      name="returnDate"
                      value={formData.returnDate}
                      onChange={handleChange}
                      className="form-control"
                      min={formData.journeyDate}
                    />
                  </div>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Seat Type</label>
                  <select
                    name="seatType"
                    value={formData.seatType}
                    onChange={handleChange}
                    className="form-control"
                  >
                    <option value="sleeper">Sleeper</option>
                    <option value="seater">Seater</option>
                    <option value="semi-sleeper">Semi-Sleeper</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Number of Seats</label>
                  <input
                    type="number"
                    name="numberOfSeats"
                    value={formData.numberOfSeats}
                    onChange={handleChange}
                    className="form-control"
                    min="1"
                    max="6"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={searchBuses}
                className="btn btn-primary btn-lg"
                disabled={loading}
              >
                {loading ? '🔍 Searching...' : '🔍 Search Buses'}
              </button>
            </form>
          </div>
        )}

        {/* Step 2: Available Buses */}
        {step === 2 && (
          <div className="fade-in">
            <button onClick={() => setStep(1)} className="btn btn-outline mb-20">
              ← Back to Search
            </button>
            
            <h2 className="mb-20">Available Buses</h2>
            
            {availableBuses.map(bus => (
              <div key={bus.id} className="bus-card card">
                <div className="bus-info">
                  <div className="bus-operator">
                    <h3>{bus.operator}</h3>
                    <span className="badge badge-primary">{bus.type}</span>
                  </div>
                  
                  <div className="bus-timing">
                    <div className="time-block">
                      <div className="time">{bus.departure}</div>
                      <div className="location">{formData.from}</div>
                    </div>
                    <div className="duration">
                      <div className="duration-line"></div>
                      <div className="duration-text">{bus.duration}</div>
                    </div>
                    <div className="time-block">
                      <div className="time">{bus.arrival}</div>
                      <div className="location">{formData.to}</div>
                    </div>
                  </div>
                  
                  <div className="bus-details">
                    <div className="detail-item">
                      <span>⭐ {bus.rating}</span>
                    </div>
                    <div className="detail-item">
                      <span>💺 {bus.seatsAvailable} seats left</span>
                    </div>
                    <div className="detail-item">
                      <span>📏 {bus.distance}</span>
                    </div>
                    {bus.amenities && bus.amenities.length > 0 && (
                      <div className="amenities">
                        {bus.amenities.map((amenity, i) => (
                          <span key={i} className="amenity-badge">{amenity}</span>
                        ))}
                      </div>
                    )}
                    <div className="price">
                      <div className="price-label">Starting from</div>
                      <div className="price-amount">₹{bus.price}</div>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => selectBus(bus)}
                  className="btn btn-primary"
                >
                  Select Bus →
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Step 3: Passenger Details */}
        {step === 3 && (
          <div className="card fade-in">
            <button onClick={() => setStep(2)} className="btn btn-outline mb-20">
              ← Back to Bus Selection
            </button>
            
            <h2>👥 Passenger Details</h2>
            
            <form onSubmit={handleSubmit}>
              {formData.passengers.map((passenger, index) => (
                <div key={index} className="passenger-section">
                  <h3>Passenger {index + 1}</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        value={passenger.name}
                        onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                        className="form-control"
                        placeholder="Enter full name"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Age *</label>
                      <input
                        type="number"
                        value={passenger.age}
                        onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                        className="form-control"
                        placeholder="Age"
                        min="1"
                        max="120"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Gender *</label>
                      <select
                        value={passenger.gender}
                        onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                        className="form-control"
                        required
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              
              {formData.passengers.length < formData.numberOfSeats && (
                <button
                  type="button"
                  onClick={addPassenger}
                  className="btn btn-outline mb-20"
                >
                  + Add Passenger
                </button>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label>Boarding Point *</label>
                  <select
                    name="boardingPoint"
                    value={formData.boardingPoint}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select Boarding Point</option>
                    {formData.from && boardingPoints[formData.from] ? (
                      boardingPoints[formData.from].map(point => (
                        <option key={point} value={point}>{point}</option>
                      ))
                    ) : (
                      <option value="City Center">City Center</option>
                    )}
                  </select>
                  {!formData.from && (
                    <small style={{ color: '#666', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                      Please select source city first
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label>Dropping Point *</label>
                  <select
                    name="droppingPoint"
                    value={formData.droppingPoint}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select Dropping Point</option>
                    {formData.to && boardingPoints[formData.to] ? (
                      boardingPoints[formData.to].map(point => (
                        <option key={point} value={point}>{point}</option>
                      ))
                    ) : (
                      <option value="City Center">City Center</option>
                    )}
                  </select>
                  {!formData.to && (
                    <small style={{ color: '#666', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                      Please select destination city first
                    </small>
                  )}
                </div>
              </div>

              <h3>📧 Contact Details</h3>
              <div className="form-row">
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

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="+91 1234567890"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="insurance"
                    checked={formData.insurance}
                    onChange={handleChange}
                  />
                  Add Travel Insurance (₹50 per passenger)
                </label>
              </div>

              <div className="form-group">
                <label>Special Requests (Optional)</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                  placeholder="Any special requirements..."
                ></textarea>
              </div>

              <div className="booking-summary">
                <h3>💰 Booking Summary</h3>
                <div className="summary-row">
                  <span>Base Fare ({formData.numberOfSeats} seats)</span>
                  <span>₹{selectedBus?.price * formData.numberOfSeats}</span>
                </div>
                {formData.insurance && (
                  <div className="summary-row">
                    <span>Insurance</span>
                    <span>₹{50 * formData.numberOfSeats}</span>
                  </div>
                )}
                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span>₹{(selectedBus?.price * formData.numberOfSeats) + (formData.insurance ? 50 * formData.numberOfSeats : 0)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={loading}
              >
                {loading ? '⏳ Processing...' : '✅ Confirm Booking'}
              </button>
            </form>
          </div>
        )}
      </div>
      </>
      )}
    </div>
  );
}

export default BusBooking;

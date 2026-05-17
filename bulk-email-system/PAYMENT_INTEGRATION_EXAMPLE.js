/**
 * PAYMENT INTEGRATION EXAMPLE
 * 
 * This file shows how to integrate PaymentGateway component
 * into your booking pages (Bus, Train, Flight, etc.)
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PaymentGateway from '../components/PaymentGateway';
import { toast } from 'react-toastify';

function BusBookingWithPayment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Search, 2: Select, 3: Details, 4: Payment
  const [bookingData, setBookingData] = useState({
    // Booking Type
    bookingType: 'bus',
    
    // Customer Info
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    
    // Journey Details
    from: 'Mumbai',
    to: 'Pune',
    journeyDate: '2024-12-25',
    
    // Bus Details
    busName: 'VRL Travels',
    busNumber: 'MH-12-AB-1234',
    seatType: 'Sleeper',
    boardingPoint: 'Dadar',
    droppingPoint: 'Swargate',
    departureTime: '10:00 PM',
    arrivalTime: '04:00 AM',
    
    // Passengers
    passengers: [
      { name: 'John Doe', age: 30, gender: 'Male', seatNumber: 'A1' },
      { name: 'Jane Doe', age: 28, gender: 'Female', seatNumber: 'A2' }
    ],
    
    // Insurance
    insurance: {
      opted: true,
      amount: 50
    },
    
    // Pricing
    basePrice: 800,
    insuranceAmount: 50,
    totalAmount: 850
  });

  // Calculate total amount
  const calculateTotal = () => {
    let total = bookingData.basePrice * bookingData.passengers.length;
    if (bookingData.insurance.opted) {
      total += bookingData.insurance.amount * bookingData.passengers.length;
    }
    return total;
  };

  // Handle successful payment
  const handlePaymentSuccess = (booking) => {
    console.log('✅ Payment successful!', booking);
    toast.success(`Booking confirmed! ID: ${booking.bookingId}`);
    
    // Redirect to success page
    navigate('/booking-success', { 
      state: { 
        bookingId: booking.bookingId,
        paymentId: booking.paymentId,
        amount: booking.amount
      } 
    });
  };

  // Handle payment failure
  const handlePaymentFailure = (error) => {
    console.error('❌ Payment failed:', error);
    toast.error('Payment failed. Please try again.');
  };

  return (
    <div className="booking-page">
      <div className="container">
        
        {/* Step 1: Search Buses */}
        {step === 1 && (
          <div className="card">
            <h2>Search Buses</h2>
            {/* Your search form here */}
            <button onClick={() => setStep(2)} className="btn btn-primary">
              Search Buses
            </button>
          </div>
        )}

        {/* Step 2: Select Bus */}
        {step === 2 && (
          <div className="card">
            <h2>Select Bus</h2>
            {/* Your bus list here */}
            <button onClick={() => setStep(3)} className="btn btn-primary">
              Continue
            </button>
          </div>
        )}

        {/* Step 3: Passenger Details */}
        {step === 3 && (
          <div className="card">
            <h2>Passenger Details</h2>
            {/* Your passenger form here */}
            <button onClick={() => setStep(4)} className="btn btn-primary">
              Proceed to Payment
            </button>
          </div>
        )}

        {/* Step 4: Payment */}
        {step === 4 && (
          <div className="payment-section">
            <div className="card">
              <h2>Booking Summary</h2>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>From:</span>
                  <strong>{bookingData.from}</strong>
                </div>
                <div className="summary-row">
                  <span>To:</span>
                  <strong>{bookingData.to}</strong>
                </div>
                <div className="summary-row">
                  <span>Date:</span>
                  <strong>{bookingData.journeyDate}</strong>
                </div>
                <div className="summary-row">
                  <span>Bus:</span>
                  <strong>{bookingData.busName}</strong>
                </div>
                <div className="summary-row">
                  <span>Passengers:</span>
                  <strong>{bookingData.passengers.length}</strong>
                </div>
                
                <div className="divider"></div>
                
                <div className="summary-row">
                  <span>Base Fare:</span>
                  <strong>₹{bookingData.basePrice * bookingData.passengers.length}</strong>
                </div>
                {bookingData.insurance.opted && (
                  <div className="summary-row">
                    <span>Insurance:</span>
                    <strong>₹{bookingData.insurance.amount * bookingData.passengers.length}</strong>
                  </div>
                )}
                
                <div className="divider"></div>
                
                <div className="summary-row total">
                  <span>Total Amount:</span>
                  <strong>₹{calculateTotal()}</strong>
                </div>
              </div>

              {/* Payment Gateway Component */}
              <div style={{ marginTop: '24px' }}>
                <PaymentGateway
                  bookingData={{
                    ...bookingData,
                    totalAmount: calculateTotal()
                  }}
                  onSuccess={handlePaymentSuccess}
                  onFailure={handlePaymentFailure}
                />
              </div>

              <button 
                onClick={() => setStep(3)} 
                className="btn btn-outline"
                style={{ marginTop: '12px', width: '100%' }}
              >
                ← Back to Details
              </button>
            </div>

            {/* Payment Info */}
            <div className="card" style={{ marginTop: '24px' }}>
              <h3>💳 Secure Payment</h3>
              <ul style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                <li>✅ 100% secure payment gateway</li>
                <li>✅ Supports UPI, Cards, Net Banking, Wallets</li>
                <li>✅ Instant booking confirmation via email</li>
                <li>✅ Easy cancellation and refund</li>
              </ul>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default BusBookingWithPayment;

/**
 * USAGE NOTES:
 * 
 * 1. Import PaymentGateway component
 * 2. Prepare bookingData object with all required fields
 * 3. Add PaymentGateway component in your payment step
 * 4. Handle success/failure callbacks
 * 5. Make sure backend server is running
 * 6. Configure Razorpay keys in backend/.env
 * 
 * REQUIRED FIELDS in bookingData:
 * - bookingType: 'bus' | 'train' | 'flight' | 'movie' | 'event'
 * - customerName: string
 * - customerEmail: string
 * - customerPhone: string
 * - totalAmount: number
 * - All other booking-specific fields
 * 
 * TESTING:
 * Use test card: 4111 1111 1111 1111
 * CVV: 123
 * Expiry: Any future date
 */

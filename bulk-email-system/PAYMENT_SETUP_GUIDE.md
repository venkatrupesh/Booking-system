# 💳 Payment Gateway Integration Guide

## Overview
This project uses **Razorpay** for real-time payment processing. Razorpay supports:
- 💳 Credit/Debit Cards
- 📱 UPI (Google Pay, PhonePe, Paytm)
- 🏦 Net Banking
- 💰 Wallets (Paytm, PhonePe, etc.)

## 🚀 Setup Instructions

### Step 1: Create Razorpay Account

1. Go to [https://razorpay.com/](https://razorpay.com/)
2. Click "Sign Up" and create an account
3. Complete KYC verification (required for live mode)
4. For testing, you can use **Test Mode** immediately

### Step 2: Get API Keys

1. Login to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Go to **Settings** → **API Keys**
3. Click **Generate Test Keys** (or Live Keys for production)
4. You'll get:
   - **Key ID**: `rzp_test_xxxxxxxxxx`
   - **Key Secret**: `xxxxxxxxxxxxxxxxxx`

### Step 3: Configure Backend

1. Open `backend/.env` file
2. Replace the placeholder values:

```env
RAZORPAY_KEY_ID=rzp_test_YOUR_ACTUAL_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_ACTUAL_KEY_SECRET
```

### Step 4: Restart Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
cd bulk-email-system
node backend/server.js
```

## 🧪 Testing Payments

### Test Card Details (Razorpay Test Mode)

**Successful Payment:**
- Card Number: `4111 1111 1111 1111`
- CVV: Any 3 digits (e.g., `123`)
- Expiry: Any future date (e.g., `12/25`)
- Name: Any name

**Failed Payment:**
- Card Number: `4000 0000 0000 0002`
- CVV: `123`
- Expiry: `12/25`

**Test UPI:**
- UPI ID: `success@razorpay`
- This will simulate successful payment

### Test Payment Flow

1. Go to Bus Booking page
2. Fill in all details
3. Click "Proceed to Payment"
4. Use test card details above
5. Complete payment
6. Check email for confirmation

## 📋 How It Works

### Payment Flow

```
1. User fills booking form
   ↓
2. Click "Pay Now" button
   ↓
3. Backend creates Razorpay order
   ↓
4. Razorpay payment popup opens
   ↓
5. User completes payment
   ↓
6. Backend verifies payment signature
   ↓
7. Booking saved to database
   ↓
8. Confirmation email sent
```

### Security Features

✅ **Payment Signature Verification** - Prevents tampering
✅ **Server-side Validation** - All checks on backend
✅ **Encrypted Communication** - HTTPS required in production
✅ **No Card Data Storage** - Razorpay handles all sensitive data

## 🔧 Integration in Your Code

### Example: Bus Booking with Payment

```javascript
import PaymentGateway from '../components/PaymentGateway';

function BusBooking() {
  const [bookingData, setBookingData] = useState({
    bookingType: 'bus',
    customerName: 'John Doe',
    customerEmail: 'john@example.com',
    customerPhone: '+91 9876543210',
    from: 'Mumbai',
    to: 'Pune',
    totalAmount: 850,
    // ... other fields
  });

  const handlePaymentSuccess = (booking) => {
    console.log('Booking confirmed:', booking);
    // Redirect to success page
    navigate('/booking-success', { state: { booking } });
  };

  const handlePaymentFailure = (error) => {
    console.error('Payment failed:', error);
    // Show error message
  };

  return (
    <div>
      {/* Your booking form */}
      
      <PaymentGateway
        bookingData={bookingData}
        onSuccess={handlePaymentSuccess}
        onFailure={handlePaymentFailure}
      />
    </div>
  );
}
```

## 🌐 Going Live (Production)

### Requirements for Live Mode:

1. **Complete KYC** on Razorpay dashboard
2. **Business Verification** (PAN, GST, Bank Account)
3. **Generate Live API Keys** from dashboard
4. **Update .env** with live keys
5. **Enable HTTPS** on your domain
6. **Test thoroughly** before launch

### Production Checklist:

- [ ] KYC completed and approved
- [ ] Live API keys configured
- [ ] HTTPS enabled
- [ ] Payment webhook configured
- [ ] Error handling tested
- [ ] Refund flow tested
- [ ] Email notifications working

## 💰 Pricing

**Razorpay Charges:**
- Domestic Cards: 2% per transaction
- UPI: 0% (free for first 50 lakh, then 0.3%)
- Net Banking: 2% per transaction
- Wallets: 2% per transaction

**No Setup Fee** | **No Annual Fee** | **No Hidden Charges**

## 🆘 Troubleshooting

### Payment popup not opening?
- Check if Razorpay script is loaded
- Open browser console for errors
- Verify API keys are correct

### Payment succeeds but booking not created?
- Check backend logs
- Verify signature verification is working
- Check MongoDB connection

### Email not received?
- Check worker is running: `node backend/worker.js`
- Verify email credentials in `.env`
- Check spam folder

## 📞 Support

**Razorpay Support:**
- Email: support@razorpay.com
- Phone: 1800-102-0480
- Docs: https://razorpay.com/docs/

**Test Your Integration:**
```bash
# Test payment endpoint
curl -X POST http://localhost:5000/api/payment/create-order \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "currency": "INR"}'
```

## 🎯 Next Steps

1. ✅ Get Razorpay account
2. ✅ Add API keys to `.env`
3. ✅ Test with test cards
4. ✅ Integrate in booking pages
5. ✅ Test complete flow
6. 🚀 Go live!

---

**Note:** Always use Test Mode during development. Switch to Live Mode only after thorough testing and KYC approval.

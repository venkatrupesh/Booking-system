# 💳 Payment Integration - Quick Start

## ✅ What's Been Done

1. ✅ Razorpay SDK installed (backend + frontend)
2. ✅ Payment routes created (`/api/payment/*`)
3. ✅ EnhancedBooking model updated with payment fields
4. ✅ PaymentGateway React component created
5. ✅ Server restarted with payment routes

## 🚀 Quick Setup (5 Minutes)

### Step 1: Get Razorpay Keys (2 min)

1. Go to https://razorpay.com/
2. Sign up (use Google/Email)
3. Dashboard → Settings → API Keys
4. Click "Generate Test Keys"
5. Copy both keys

### Step 2: Add Keys to .env (1 min)

Open `backend/.env` and replace:

```env
RAZORPAY_KEY_ID=rzp_test_YOUR_ACTUAL_KEY_HERE
RAZORPAY_KEY_SECRET=YOUR_ACTUAL_SECRET_HERE
```

### Step 3: Restart Server (1 min)

```bash
# Stop current server (Ctrl+C if running)
cd bulk-email-system
node backend/server.js
```

### Step 4: Test Payment (1 min)

Use these test credentials:
- **Card**: `4111 1111 1111 1111`
- **CVV**: `123`
- **Expiry**: `12/25`
- **Name**: Any name

## 📝 How to Use in Your Code

### Simple Integration:

```javascript
import PaymentGateway from '../components/PaymentGateway';

function YourBookingPage() {
  const bookingData = {
    bookingType: 'bus',
    customerName: 'John Doe',
    customerEmail: 'john@example.com',
    customerPhone: '+91 9876543210',
    totalAmount: 850,
    // ... other booking details
  };

  return (
    <PaymentGateway
      bookingData={bookingData}
      onSuccess={(booking) => {
        console.log('Payment successful!', booking);
        // Redirect to success page
      }}
      onFailure={(error) => {
        console.log('Payment failed:', error);
        // Show error message
      }}
    />
  );
}
```

## 🎯 API Endpoints

### 1. Create Payment Order
```
POST /api/payment/create-order
Body: { amount: 850, currency: "INR", bookingData: {...} }
```

### 2. Verify Payment
```
POST /api/payment/verify-payment
Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingData }
```

### 3. Check Payment Status
```
GET /api/payment/status/:orderId
```

### 4. Process Refund
```
POST /api/payment/refund
Body: { paymentId, amount, bookingId }
```

## 🧪 Test the Integration

### Test Payment Endpoint:

```bash
curl -X POST http://localhost:5000/api/payment/create-order \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100,
    "currency": "INR",
    "bookingData": {
      "bookingType": "bus",
      "customerEmail": "test@example.com"
    }
  }'
```

Expected response:
```json
{
  "success": true,
  "orderId": "order_xxxxx",
  "amount": 10000,
  "currency": "INR",
  "keyId": "rzp_test_xxxxx"
}
```

## 🔒 Security Features

✅ Payment signature verification
✅ Server-side validation
✅ No card data stored
✅ Encrypted transactions
✅ PCI DSS compliant (via Razorpay)

## 💡 Payment Flow

```
User clicks "Pay Now"
    ↓
Create Razorpay order (backend)
    ↓
Open Razorpay payment popup
    ↓
User enters card/UPI details
    ↓
Payment processed by Razorpay
    ↓
Verify payment signature (backend)
    ↓
Save booking to database
    ↓
Send confirmation email
    ↓
Show success page
```

## 📧 What Happens After Payment?

1. ✅ Booking saved to MongoDB
2. ✅ Payment details recorded
3. ✅ Confirmation email sent automatically
4. ✅ Booking ID generated
5. ✅ User redirected to success page

## 🆘 Troubleshooting

**Payment popup not opening?**
- Check browser console for errors
- Verify Razorpay keys in .env
- Make sure server is running

**Payment succeeds but booking not created?**
- Check backend logs
- Verify MongoDB is connected
- Check email worker is running

**Email not received?**
- Start worker: `node backend/worker.js`
- Check email credentials in .env
- Look in spam folder

## 📱 Supported Payment Methods

- 💳 Credit/Debit Cards (Visa, Mastercard, Amex, RuPay)
- 📱 UPI (Google Pay, PhonePe, Paytm, BHIM)
- 🏦 Net Banking (All major banks)
- 💰 Wallets (Paytm, PhonePe, Mobikwik, etc.)
- 💵 EMI Options (for eligible cards)

## 💰 Pricing

**Test Mode**: FREE (unlimited transactions)
**Live Mode**: 
- Cards: 2% per transaction
- UPI: FREE (up to ₹50 lakh/month)
- Net Banking: 2%
- Wallets: 2%

## 🚀 Going Live

1. Complete KYC on Razorpay
2. Get business verification done
3. Generate Live API keys
4. Update .env with live keys
5. Enable HTTPS on your domain
6. Test thoroughly
7. Launch! 🎉

## 📚 Resources

- **Razorpay Docs**: https://razorpay.com/docs/
- **Test Cards**: https://razorpay.com/docs/payments/payments/test-card-details/
- **Integration Guide**: See `PAYMENT_SETUP_GUIDE.md`
- **Code Example**: See `PAYMENT_INTEGRATION_EXAMPLE.js`

---

**Need Help?** Check the detailed guide in `PAYMENT_SETUP_GUIDE.md`

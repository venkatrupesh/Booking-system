# 🧪 How to Test Payment Integration

## ✅ Payment is Now Integrated!

The payment gateway is fully integrated into the Bus Booking page. Here's how to test it:

## 🚀 Quick Test (5 Steps)

### Step 1: Start Frontend
```bash
cd bulk-email-system/frontend
npm start
```
Frontend will open at: http://localhost:3000

### Step 2: Go to Bus Booking
- Click on "🚌 Bus" in the navigation
- Or go directly to: http://localhost:3000/bus

### Step 3: Fill Booking Form

**Search Buses:**
- From: Mumbai
- To: Pune
- Journey Date: Any future date
- Seat Type: Sleeper
- Number of Seats: 1
- Click "🔍 Search Buses"

**Select Bus:**
- Click "Select Bus →" on any available bus

**Passenger Details:**
- Name: John Doe
- Age: 30
- Gender: Male
- Boarding Point: Dadar
- Dropping Point: Swargate
- Email: your-email@example.com
- Phone: +91 9876543210
- Click "Proceed to Payment →"

### Step 4: Make Payment

You'll see the **Payment Page** with:
- Complete booking summary
- Total amount
- **"💳 Pay ₹XXX"** button

Click the payment button and use these **TEST CREDENTIALS**:

```
Card Number: 4111 1111 1111 1111
CVV: 123
Expiry: 12/25
Name: Test User
```

### Step 5: Confirm Success

After payment:
- ✅ You'll see "Payment successful!" message
- ✅ Booking confirmation alert with Booking ID
- ✅ Email sent to your address
- ✅ Booking saved in database

## 📋 What Happens Behind the Scenes

```
1. User clicks "Pay Now"
   ↓
2. Frontend creates Razorpay order (POST /api/payment/create-order)
   ↓
3. Razorpay payment popup opens
   ↓
4. User enters card details
   ↓
5. Payment processed by Razorpay
   ↓
6. Backend verifies payment signature (POST /api/payment/verify-payment)
   ↓
7. Booking saved to MongoDB
   ↓
8. Confirmation email queued
   ↓
9. Success message shown to user
```

## 🔧 Setup Razorpay (Required for Live Payments)

### For Testing (Current Setup):
- Uses placeholder Razorpay keys
- Works in test mode
- No real money charged

### For Production:
1. Sign up at https://razorpay.com/
2. Get API keys from dashboard
3. Update `backend/.env`:
```env
RAZORPAY_KEY_ID=rzp_live_YOUR_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_KEY_SECRET
```

## 🎯 Test Different Scenarios

### Successful Payment:
```
Card: 4111 1111 1111 1111
CVV: 123
Expiry: Any future date
```

### Failed Payment:
```
Card: 4000 0000 0000 0002
CVV: 123
Expiry: Any future date
```

### Test UPI:
```
UPI ID: success@razorpay
```

## 📧 Email Confirmation

After successful payment, check your email for:
- Booking ID
- Payment ID
- Journey details
- Passenger information
- Boarding/dropping points
- Total amount paid

**Note:** Make sure the email worker is running:
```bash
cd bulk-email-system
node backend/worker.js
```

## 🔍 Verify in Database

Check MongoDB to see the booking:
```bash
# Open MongoDB Compass
# Connect to: mongodb://localhost:27017
# Database: emailAutomation
# Collection: enhancedbookings
```

You'll see:
- bookingId
- paymentStatus: "completed"
- paymentId
- orderId
- All booking details

## 🎨 Payment Page Features

✅ **Complete Booking Summary**
- Journey details
- Passenger list
- Boarding/dropping points
- Price breakdown

✅ **Secure Payment Button**
- Razorpay integration
- Multiple payment methods
- Real-time verification

✅ **Payment Info Card**
- Security features
- Supported payment methods
- Test credentials (in test mode)

## 🆘 Troubleshooting

### Payment popup not opening?
- Check browser console for errors
- Verify backend server is running (port 5000)
- Check Razorpay script loaded

### Payment succeeds but booking not created?
- Check backend logs
- Verify MongoDB is connected
- Check payment verification endpoint

### Email not received?
- Start worker: `node backend/worker.js`
- Check email credentials in `.env`
- Look in spam folder

## 📱 Mobile Testing

The payment flow is fully responsive:
- Works on mobile browsers
- Razorpay popup adapts to screen size
- Touch-friendly interface

## 🚀 Next Steps

1. ✅ Test the complete flow
2. ✅ Get Razorpay account for production
3. ✅ Add real API keys
4. ✅ Test with real payment methods
5. ✅ Deploy to production

---

**Current Status:**
- ✅ Backend payment routes working
- ✅ Frontend payment component integrated
- ✅ Bus booking page has payment flow
- ✅ Email notifications configured
- ✅ Database schema updated
- ✅ Test mode ready

**You can now test the complete payment flow!** 🎉

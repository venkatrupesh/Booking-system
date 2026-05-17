# 📱 Fast2SMS Integration Guide (FREE - 100 SMS/day)

## ✅ What's Integrated

Your BookEase app now sends SMS notifications for:
- 📱 Booking confirmations
- 🔐 OTP verification (ready to use)
- 📨 Custom notifications

**Cost:** FREE (100 SMS per day)

---

## 🚀 Quick Setup (5 Minutes)

### Step 1: Sign Up for Fast2SMS

1. **Go to:** [https://www.fast2sms.com/](https://www.fast2sms.com/)
2. **Click:** "Sign Up" or "Register"
3. **Fill in:**
   - Name
   - Email
   - Phone number
   - Password
4. **Verify** your phone number (OTP will be sent)

### Step 2: Get Your API Key

1. **Login** to Fast2SMS dashboard
2. **Go to:** [https://www.fast2sms.com/dashboard/dev-api](https://www.fast2sms.com/dashboard/dev-api)
3. **Copy** your API key (looks like: `xxxxxxxxxxxxxxxxxxxxxxxxxxx`)

### Step 3: Add API Key to Your Project

**Open:** `bulk-email-system/backend/.env`

**Find this line:**
```env
FAST2SMS_API_KEY=your_fast2sms_api_key_here
```

**Replace with your actual key:**
```env
FAST2SMS_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Step 4: Restart Backend Server

```bash
# Stop the server (Ctrl+C)
cd bulk-email-system/backend
npm start
```

### Step 5: Test SMS

1. Book a bus ticket
2. Enter your phone number (10 digits, no +91)
3. You should receive SMS confirmation!

---

## 📊 What You Get (FREE)

### Free Tier
- ✅ **100 SMS per day** - FREE forever
- ✅ No credit card required
- ✅ Works in India
- ✅ Instant delivery
- ✅ API access

### SMS Types Supported
- ✅ Transactional SMS (OTP, booking confirmations)
- ✅ Promotional SMS
- ✅ Unicode SMS (Hindi, etc.)

---

## 🎯 Features Implemented

### 1. Booking Confirmation SMS
**Sent automatically** when user books a ticket:
```
BookEase: Your booking is confirmed!
Booking ID: BUS1234567890
From: Mumbai
To: Pune
Date: 20/05/2026
Seats: 2
Check your email for ticket details.
```

### 2. OTP SMS (Ready to Use)
**For email/phone verification:**
```
Your BookEase verification code is: 123456
Valid for 10 minutes.
Do not share this code with anyone.
```

### 3. Custom SMS
**Send any custom message:**
```javascript
await smsService.sendCustomSMS(
  '9876543210',
  'Your journey starts in 2 hours. Have a safe trip!',
  {}
);
```

---

## 💻 How to Use in Code

### Send Booking Confirmation
```javascript
const smsService = require('./services/smsService');

await smsService.sendBookingConfirmation('9876543210', {
  bookingId: 'BUS1234567890',
  from: 'Mumbai',
  to: 'Pune',
  journeyDate: '2026-05-20',
  numberOfSeats: 2
});
```

### Send OTP
```javascript
await smsService.sendOTP('9876543210', '123456');
```

### Send Custom SMS
```javascript
await smsService.sendSMS(
  '9876543210',
  'Your custom message here'
);
```

### Check SMS Balance
```javascript
const balance = await smsService.checkBalance();
console.log('Remaining SMS:', balance.balance);
```

---

## 📱 Phone Number Format

**Correct formats:**
- ✅ `9876543210` (10 digits)
- ✅ `+919876543210` (with country code)
- ✅ `+91 9876543210` (with space)

**System automatically cleans:**
- Removes +91
- Removes spaces
- Removes special characters
- Takes last 10 digits

---

## 🔍 Testing

### Test SMS Sending

Create a test file: `test-sms.js`

```javascript
const smsService = require('./backend/services/smsService');

async function testSMS() {
  // Replace with your phone number
  const result = await smsService.sendSMS(
    '9876543210',
    'Test SMS from BookEase! If you receive this, SMS integration is working!'
  );
  
  console.log(result);
}

testSMS();
```

Run:
```bash
cd bulk-email-system
node test-sms.js
```

---

## 📊 Monitoring Usage

### Check SMS Balance
```bash
# In your backend code
const balance = await smsService.checkBalance();
console.log('SMS Balance:', balance);
```

### Fast2SMS Dashboard
- Login to [fast2sms.com](https://www.fast2sms.com/)
- View SMS history
- Check remaining balance
- See delivery reports

---

## 🆘 Troubleshooting

### SMS Not Sending?

**1. Check API Key**
```bash
# Make sure .env has correct key
FAST2SMS_API_KEY=your_actual_key_here
```

**2. Check Phone Number**
- Must be 10 digits
- Must be Indian number
- No special characters

**3. Check Console Logs**
```bash
# Look for these messages:
✅ SMS sent to 9876543210
❌ SMS sending failed: [error message]
```

**4. Verify API Key is Active**
- Login to Fast2SMS dashboard
- Check if API key is enabled
- Verify account is active

### Common Errors

**"Invalid API key"**
- Check if key is correct in .env
- Restart backend server

**"Invalid phone number"**
- Must be 10 digits
- Must be Indian number

**"Daily limit exceeded"**
- You've sent 100 SMS today
- Wait until tomorrow
- Or upgrade to paid plan

---

## 💰 Upgrade Options (Optional)

### If You Need More Than 100 SMS/day

**Fast2SMS Pricing:**
- ₹0.15 per SMS (Transactional)
- ₹0.10 per SMS (Promotional)
- No monthly fees
- Pay as you go

**To Upgrade:**
1. Login to Fast2SMS
2. Add credits (₹100 minimum)
3. Start sending unlimited SMS

---

## 🎯 Best Practices

### 1. Use SMS for Important Notifications
- ✅ Booking confirmations
- ✅ OTP verification
- ✅ Journey reminders
- ❌ Marketing (use email instead)

### 2. Keep Messages Short
- Max 160 characters per SMS
- Longer messages = multiple SMS
- Be concise and clear

### 3. Include Branding
```
BookEase: Your booking is confirmed!
```

### 4. Add Opt-out Option
```
Reply STOP to unsubscribe
```

---

## 📈 Production Deployment

### Environment Variables

**For Railway/Heroku:**
```env
FAST2SMS_API_KEY=your_production_key
```

**For Vercel (Frontend):**
```env
# Not needed - SMS is backend only
```

### Security

- ✅ Never expose API key in frontend
- ✅ Keep API key in .env file
- ✅ Don't commit .env to Git
- ✅ Use environment variables in production

---

## 🎉 You're All Set!

Your BookEase app now sends SMS notifications!

**What's Working:**
- ✅ Booking confirmations via SMS
- ✅ Email confirmations
- ✅ 100 FREE SMS per day
- ✅ Professional notifications

**Next Steps:**
1. Get your Fast2SMS API key
2. Add to .env file
3. Restart server
4. Test by booking a ticket!

---

## 📞 Support

**Fast2SMS Support:**
- Website: [fast2sms.com](https://www.fast2sms.com/)
- Email: support@fast2sms.com
- Phone: Check their website

**Your SMS Service:**
- File: `backend/services/smsService.js`
- Documentation: This file

---

**Ready to send SMS? Get your API key and add it to .env!** 📱

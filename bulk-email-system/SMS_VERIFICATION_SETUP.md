# 📱 SMS Verification Setup - Complete Guide

## What Changed

✅ **Registration now sends OTP via SMS** (not email)  
✅ **Verification page shows "Enter code sent to your phone"**  
✅ **Phone number is now REQUIRED** for registration  
✅ **Backend logs SMS sending status** for debugging  

---

## Step 1: Kill All Node Processes

**IMPORTANT:** You MUST restart the backend to load the changes!

```bash
taskkill /F /IM node.exe
```

Or use Task Manager:
1. Press `Ctrl + Shift + Esc`
2. Go to "Details" tab
3. Kill ALL `node.exe` processes

---

## Step 2: Test SMS API Directly

Before testing the full app, verify Fast2SMS is working:

```bash
cd bulk-email-system
node test-sms-direct.js
```

**Edit the file first** and change `TEST_PHONE` to your actual phone number!

Expected output:
```
✅ SMS API Response:
{
  "return": true,
  "request_id": "...",
  "message": ["SMS sent successfully"]
}

📱 Check your phone for SMS!
```

If this works → Fast2SMS is configured correctly ✅  
If this fails → Check the error message and Fast2SMS dashboard

---

## Step 3: Start Backend Server

```bash
cd bulk-email-system/backend
npm start
```

**Look for these in console:**
- ✅ "MongoDB connected successfully"
- ✅ "Server running on port 5000"
- ✅ NO warning about "API key not configured"

---

## Step 4: Start Frontend

Open a NEW terminal:

```bash
cd bulk-email-system/frontend
npm start
```

Browser will open to http://localhost:3000

---

## Step 5: Test Registration with SMS

1. Go to http://localhost:3000
2. Click "Register"
3. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - **Phone: 9876543210** (YOUR 10-digit number, no +91)
   - Password: Test@123
   - Confirm Password: Test@123
4. Click "Register"

**What should happen:**

✅ **Frontend:** Shows success message "Check your phone for verification code via SMS"  
✅ **Backend Console:** Shows `📱 SMS Result: { success: true, ... }`  
✅ **Your Phone:** Receives SMS with 6-digit code within 30 seconds  

---

## Step 6: Verify with SMS Code

1. Check your phone for SMS
2. Enter the 6-digit code on the verification page
3. Click "Verify Account"
4. Should redirect to login page

---

## Debugging

### Check Backend Console

After registration, you should see:

```
📱 SMS Result: { success: true, message: 'SMS sent successfully', data: {...} }
✅ SMS sent to 9876543210
```

**If you see:**
```
⚠️ Fast2SMS API key not configured. SMS not sent.
```
→ Backend server is still running old code. Go back to Step 1.

**If you see:**
```
❌ SMS sending failed: [error message]
```
→ Check the error message. Common issues:
- Invalid API key
- No SMS credits
- Invalid phone number format
- API key not activated

### Check Fast2SMS Dashboard

1. Go to: https://www.fast2sms.com/dashboard
2. Check "SMS History" to see if SMS was sent
3. Check "Wallet" to see remaining credits (should have 100 free)
4. Check "API" section to verify key is active

### Test Environment Variables

```bash
cd bulk-email-system/backend
node test-env.js
```

Should show:
```
FAST2SMS_API_KEY: ✅ Set
Length: 80
First 10 chars: 2BEyOmlsvP...
```

---

## Common Issues

### Issue 1: "Phone number is required"
**Solution:** Make sure you enter a 10-digit phone number in the registration form.

### Issue 2: SMS not arriving
**Possible causes:**
1. Wrong phone number format (should be 10 digits, no +91)
2. No SMS credits remaining
3. Phone number blocked by carrier
4. SMS delayed (wait up to 60 seconds)

**Check:**
- Backend console for SMS sending confirmation
- Fast2SMS dashboard for SMS history
- Your phone's SMS inbox (check spam/blocked)

### Issue 3: "Invalid verification code"
**Possible causes:**
1. Entered wrong code
2. Code expired (valid for 10 minutes)
3. Used code from email instead of SMS

**Solution:**
- Check your phone for the SMS code
- Make sure you're entering the 6-digit code from SMS
- Register again if code expired

### Issue 4: Backend still shows "API key not configured"
**Solution:**
1. Make sure you killed ALL Node processes
2. Close ALL terminal windows
3. Open NEW terminal
4. Start backend fresh
5. Check console output

---

## What Happens Now

### Registration Flow:
1. User fills registration form with phone number
2. Backend generates 6-digit OTP
3. Backend sends OTP via SMS to phone number
4. Backend also sends email as backup
5. User receives SMS with OTP
6. User enters OTP on verification page
7. Backend verifies OTP
8. Account is activated
9. User can login

### SMS Messages Sent:

1. **Registration OTP:**
   ```
   Your BookEase verification code is: 123456. 
   Valid for 10 minutes. Do not share this code with anyone.
   ```

2. **Welcome SMS (after verification):**
   ```
   Welcome to BookEase! Your account is now verified. 
   Start booking your journey today! 🎉
   ```

3. **Login Notification:**
   ```
   BookEase: New login detected on your account at [time]. 
   If this wasn't you, please contact support immediately.
   ```

4. **Booking Confirmation:**
   ```
   BookEase: Your booking is confirmed! 
   Booking ID: [id]
   From: [source]
   To: [destination]
   Date: [date]
   Seats: [count]
   Check your email for ticket details.
   ```

---

## Testing Checklist

- [ ] Killed all Node processes
- [ ] Tested SMS API directly with `test-sms-direct.js`
- [ ] Started backend server fresh
- [ ] Started frontend
- [ ] Registered with valid 10-digit phone number
- [ ] Backend console shows "SMS sent successfully"
- [ ] Received SMS on phone
- [ ] Entered OTP from SMS
- [ ] Account verified successfully
- [ ] Can login with credentials

---

## Important Notes

- **Free Tier:** 100 SMS per day
- **Phone Format:** 10 digits only (e.g., 9876543210)
- **No +91:** Don't include country code
- **SMS Delay:** Can take 10-60 seconds
- **Validity:** OTP valid for 10 minutes
- **Backup:** Email also sent as backup

---

## Fast2SMS Resources

- **Dashboard:** https://www.fast2sms.com/dashboard
- **API Docs:** https://www.fast2sms.com/dashboard/dev-api
- **SMS History:** Check dashboard for sent SMS
- **Wallet:** Check remaining credits
- **Support:** Contact via dashboard if issues

---

## Success Indicators

✅ Backend console: `📱 SMS Result: { success: true }`  
✅ Backend console: `✅ SMS sent to [phone]`  
✅ Phone receives SMS within 30 seconds  
✅ Verification page shows "Enter code sent to your phone"  
✅ Can verify account with SMS code  
✅ Can login after verification  

---

## Next Steps

Once SMS verification is working:

1. Test login (should send security SMS)
2. Test booking (should send confirmation SMS)
3. Test feedback (should send thank you SMS)
4. Check all SMS features are working
5. Ready for deployment!

---

## Need Help?

1. Run `node test-sms-direct.js` to test SMS API
2. Check backend console for error messages
3. Check Fast2SMS dashboard for SMS history
4. Verify API key is correct in .env file
5. Make sure phone number is 10 digits
6. Wait up to 60 seconds for SMS to arrive

---

**TL;DR:**
1. Kill all Node processes
2. Test SMS with `node test-sms-direct.js`
3. Start backend and frontend fresh
4. Register with 10-digit phone number
5. Check phone for SMS with OTP
6. Enter OTP to verify account

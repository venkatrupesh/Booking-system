# 🔄 COMPLETE RESTART GUIDE - FIX SMS ISSUE

## ⚠️ THE PROBLEM

Your backend server is running **OLD CODE** that doesn't have the Fast2SMS API key loaded.

Even though the API key is correctly added to `.env`, the running Node.js process needs to be **COMPLETELY KILLED AND RESTARTED** to load new environment variables.

**Terminal shows:** `⚠️ Fast2SMS API key not configured. SMS not sent.`

**This means:** The server process is still using old environment variables from when it first started.

---

## ✅ THE SOLUTION - 3 STEPS

### STEP 1: KILL ALL NODE.JS PROCESSES

**Option A: Use Task Manager (RECOMMENDED)**
1. Press `Ctrl + Shift + Esc` to open Task Manager
2. Go to "Details" tab
3. Find ALL processes named `node.exe`
4. Right-click each one → "End Task"
5. Make sure ALL Node.js processes are gone

**Option B: Use Command (FASTER)**
```bash
taskkill /F /IM node.exe
```

This will kill ALL Node.js processes at once.

---

### STEP 2: START BACKEND SERVER

```bash
cd bulk-email-system/backend
npm start
```

**VERIFY IN CONSOLE:**
- You should see: `✅ SMS sent to [phone]` when registering
- You should NOT see: `⚠️ Fast2SMS API key not configured`

If you still see the warning, the API key is not loading. Run this test:
```bash
node test-env.js
```

---

### STEP 3: START FRONTEND

Open a NEW terminal:
```bash
cd bulk-email-system/frontend
npm start
```

---

## 🧪 TEST SMS FUNCTIONALITY

### Test 1: Registration with SMS
1. Go to Register page
2. Fill in details with a valid 10-digit phone number
3. Submit registration
4. **Check backend console** - should see: `✅ SMS sent to [phone]`
5. Check your phone for OTP SMS

### Test 2: Verify Email (Welcome SMS)
1. Check your email for verification code
2. Enter code on verification page
3. **Check backend console** - should see: `✅ SMS sent to [phone]`
4. Check your phone for welcome SMS

### Test 3: Login (Security SMS)
1. Login with your credentials
2. **Check backend console** - should see: `✅ SMS sent to [phone]`
3. Check your phone for login notification SMS

### Test 4: Bus Booking (Confirmation SMS)
1. Search for buses
2. Book a ticket
3. Complete payment
4. **Check backend console** - should see: `✅ SMS sent to [phone]`
5. Check your phone for booking confirmation SMS

---

## 🔍 TROUBLESHOOTING

### Still seeing "API key not configured"?

**Check 1: Verify .env file**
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

**Check 2: Make sure you're in the right directory**
```bash
cd bulk-email-system/backend
pwd  # Should show: .../bulk-email-system/backend
```

**Check 3: Restart from scratch**
1. Kill ALL Node.js processes
2. Close ALL terminals
3. Open NEW terminal
4. Navigate to backend folder
5. Run `npm start`

---

## 📱 SMS FEATURES IMPLEMENTED

✅ **Registration OTP** - SMS with verification code  
✅ **Welcome SMS** - After email verification  
✅ **Login Notification** - Security alert SMS  
✅ **Booking Confirmation** - SMS with booking details  
✅ **Feedback Thank You** - SMS after feedback submission  

---

## 🎯 QUICK RESTART SCRIPT

Use the provided batch file:
```bash
./RESTART_EVERYTHING.bat
```

This will:
1. Kill all Node.js processes
2. Start backend server
3. Wait 5 seconds
4. Start frontend

---

## 📊 EXPECTED CONSOLE OUTPUT

**When SMS is working correctly:**
```
✅ SMS sent to 9876543210
```

**When SMS is NOT configured:**
```
⚠️ Fast2SMS API key not configured. SMS not sent.
```

If you see the warning, the server needs to be restarted!

---

## 🚀 AFTER RESTART

Once everything is running:
1. Register a new user with phone number
2. Check backend console for `✅ SMS sent`
3. Check your phone for SMS
4. If SMS arrives → SUCCESS! ✅
5. If no SMS → Check Fast2SMS dashboard for errors

---

## 💡 IMPORTANT NOTES

- **Free Tier:** Fast2SMS gives 100 SMS per day for free
- **Phone Format:** Use 10-digit Indian mobile number (no +91)
- **SMS Delay:** May take 10-30 seconds to arrive
- **Check Dashboard:** https://www.fast2sms.com/dashboard
- **API Docs:** https://www.fast2sms.com/dashboard/dev-api

---

## ✅ CHECKLIST

- [ ] Killed ALL Node.js processes
- [ ] Started backend server fresh
- [ ] Verified no warning in console
- [ ] Started frontend
- [ ] Tested registration with phone number
- [ ] Received SMS on phone
- [ ] SMS feature working! 🎉

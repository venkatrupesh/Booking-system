# 🔒 Google reCAPTCHA Setup Guide

## What is reCAPTCHA?

reCAPTCHA is Google's free service that protects your website from spam and abuse. It shows the "I'm not a robot" checkbox that prevents bots from registering fake accounts.

**Benefits:**
- ✅ Blocks bots and automated registrations
- ✅ Prevents spam and fake accounts
- ✅ FREE (unlimited use)
- ✅ Easy to implement
- ✅ Works with email validation

---

## Step 1: Get reCAPTCHA Keys (FREE)

### 1.1 Go to reCAPTCHA Admin

Visit: https://www.google.com/recaptcha/admin/create

### 1.2 Fill in the Form

**Label:** BookEase (or your app name)

**reCAPTCHA type:** Select **reCAPTCHA v2** → **"I'm not a robot" Checkbox**

**Domains:** Add these domains:
- `localhost` (for development)
- `127.0.0.1` (for development)
- Your production domain (when you deploy)

**Owners:** Your Gmail address

**Accept terms** and click **Submit**

### 1.3 Copy Your Keys

You'll get two keys:

1. **Site Key** (starts with `6L...`) - Used in frontend
2. **Secret Key** (starts with `6L...`) - Used in backend

**Keep these keys safe!**

---

## Step 2: Add Keys to Your App

### 2.1 Backend Configuration

Edit `bulk-email-system/backend/.env`:

```env
# Google reCAPTCHA Secret Key
RECAPTCHA_SECRET_KEY=YOUR_SECRET_KEY_HERE
```

Replace `YOUR_SECRET_KEY_HERE` with your actual secret key.

### 2.2 Frontend Configuration

Edit `bulk-email-system/frontend/.env`:

```env
# Google reCAPTCHA Site Key
REACT_APP_RECAPTCHA_SITE_KEY=YOUR_SITE_KEY_HERE
```

Replace `YOUR_SITE_KEY_HERE` with your actual site key.

---

## Step 3: Test It

### 3.1 Restart Servers

Kill all Node processes and restart:

```bash
taskkill /F /IM node.exe
cd bulk-email-system/backend
npm start
```

Open new terminal:
```bash
cd bulk-email-system/frontend
npm start
```

### 3.2 Test Registration

1. Go to http://localhost:3000
2. Click "Register"
3. You should see the reCAPTCHA checkbox
4. Fill in the form
5. Check the "I'm not a robot" box
6. Click "Register"

**If CAPTCHA is not configured:**
- Registration works without CAPTCHA (for development)
- No checkbox appears
- Backend logs: "⚠️ reCAPTCHA not configured - skipping verification"

**If CAPTCHA is configured:**
- Checkbox appears on registration form
- Must check the box to register
- Backend logs: "✅ CAPTCHA verified"

---

## How It Works

### Registration Flow with CAPTCHA:

1. User fills registration form
2. User checks "I'm not a robot" box
3. Google verifies user is human
4. Frontend gets CAPTCHA token
5. Frontend sends token with registration data
6. Backend verifies token with Google
7. If valid → Continue registration
8. If invalid → Show error

### Backend Console Output:

**With CAPTCHA configured:**
```
🔒 Verifying CAPTCHA...
✅ CAPTCHA verified
🔍 Validating email: user@gmail.com
✅ Email validation passed
📧 Verification Email Sent
```

**Without CAPTCHA configured:**
```
⚠️ reCAPTCHA not configured - skipping verification
🔍 Validating email: user@gmail.com
✅ Email validation passed
📧 Verification Email Sent
```

---

## Development vs Production

### Development (localhost):

**Option 1: No CAPTCHA** (easier for testing)
- Leave `RECAPTCHA_SECRET_KEY` empty in backend `.env`
- Leave `REACT_APP_RECAPTCHA_SITE_KEY` empty in frontend `.env`
- Registration works without CAPTCHA
- Good for quick testing

**Option 2: With CAPTCHA** (more realistic)
- Add both keys to `.env` files
- CAPTCHA appears on registration
- More realistic testing

### Production (deployed):

**MUST use CAPTCHA:**
- Add both keys to `.env` files
- Add your production domain to reCAPTCHA admin
- CAPTCHA protects against bots

---

## Troubleshooting

### Issue 1: CAPTCHA not appearing

**Possible causes:**
1. `REACT_APP_RECAPTCHA_SITE_KEY` is empty
2. Frontend not restarted after adding key
3. Wrong site key

**Solution:**
1. Check `frontend/.env` has site key
2. Restart frontend: `npm start`
3. Verify site key is correct

### Issue 2: "Please complete the CAPTCHA verification"

**Cause:** User didn't check the CAPTCHA box

**Solution:** Check the "I'm not a robot" box before submitting

### Issue 3: "CAPTCHA verification failed"

**Possible causes:**
1. Wrong secret key in backend
2. CAPTCHA token expired (valid for 2 minutes)
3. Network error

**Solution:**
1. Check `backend/.env` has correct secret key
2. Try again (CAPTCHA resets on error)
3. Check internet connection

### Issue 4: CAPTCHA works on localhost but not on production

**Cause:** Production domain not added to reCAPTCHA admin

**Solution:**
1. Go to https://www.google.com/recaptcha/admin
2. Click on your site
3. Add production domain to "Domains" list
4. Save

---

## Security Features

### What CAPTCHA Protects Against:

✅ **Bot Registrations**
- Automated scripts can't register
- Prevents mass fake accounts

✅ **Spam**
- Blocks spam bots
- Reduces fake registrations

✅ **Brute Force**
- Slows down automated attacks
- Makes mass registration harder

### Combined with Email Validation:

✅ CAPTCHA → Blocks bots  
✅ Email validation → Blocks fake emails  
✅ Quality scoring → Blocks suspicious emails  
✅ MX check → Blocks non-existent domains  

**Result:** Very strong protection against fake registrations!

---

## reCAPTCHA Types

### v2 Checkbox (What we're using) ✅
- Shows "I'm not a robot" checkbox
- Simple and effective
- FREE
- Good user experience

### v2 Invisible
- No checkbox
- Runs in background
- May show challenge if suspicious

### v3 (Score-based)
- No user interaction
- Returns score 0-1
- More complex to implement

**We're using v2 Checkbox** because it's:
- Easy to implement
- Clear to users
- Effective against bots
- FREE

---

## Testing CAPTCHA

### Test 1: Without CAPTCHA Keys

1. Leave keys empty in `.env` files
2. Start app
3. Register → Should work without CAPTCHA
4. Backend logs: "⚠️ reCAPTCHA not configured"

### Test 2: With CAPTCHA Keys

1. Add keys to `.env` files
2. Restart app
3. Register → Should show CAPTCHA checkbox
4. Try submitting without checking → Error
5. Check box → Should work
6. Backend logs: "✅ CAPTCHA verified"

### Test 3: Expired CAPTCHA

1. Check CAPTCHA box
2. Wait 3 minutes (CAPTCHA expires after 2 minutes)
3. Submit form → Error
4. CAPTCHA resets automatically
5. Check box again → Should work

---

## Cost

**reCAPTCHA is 100% FREE!**

- ✅ Unlimited requests
- ✅ No credit card required
- ✅ No monthly fees
- ✅ No hidden costs

---

## Privacy

reCAPTCHA collects:
- User interactions
- Browser information
- IP address

This is used to determine if user is human.

**Privacy Policy:** https://policies.google.com/privacy

---

## Example Keys (for testing only)

**DO NOT use these in production!**

These are example keys for localhost testing:

**Site Key:** `6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI`  
**Secret Key:** `6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe`

These keys always return success (for testing only).

---

## Quick Setup Checklist

- [ ] Go to https://www.google.com/recaptcha/admin/create
- [ ] Select reCAPTCHA v2 → "I'm not a robot" Checkbox
- [ ] Add `localhost` to domains
- [ ] Copy Site Key
- [ ] Copy Secret Key
- [ ] Add Secret Key to `backend/.env`
- [ ] Add Site Key to `frontend/.env`
- [ ] Restart backend server
- [ ] Restart frontend server
- [ ] Test registration
- [ ] See CAPTCHA checkbox
- [ ] Check box and register
- [ ] Verify backend logs show "✅ CAPTCHA verified"

---

## Summary

✅ **reCAPTCHA is FREE and easy to set up**  
✅ **Blocks bots and fake registrations**  
✅ **Works with email validation**  
✅ **Optional for development**  
✅ **Required for production**  

**Get your keys:** https://www.google.com/recaptcha/admin/create

**Total setup time:** 5 minutes

---

## Need Help?

- **reCAPTCHA Admin:** https://www.google.com/recaptcha/admin
- **Documentation:** https://developers.google.com/recaptcha
- **Support:** https://support.google.com/recaptcha

---

**You're all set!** Get your reCAPTCHA keys and add them to the `.env` files to enable CAPTCHA protection.

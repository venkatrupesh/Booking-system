# 🗺️ Add Google Maps API Key (5 Minutes)

## You're Currently On: Google Cloud Console ✅

## Step-by-Step Instructions

### 1. Enable Maps JavaScript API (2 minutes)

1. **Click** the hamburger menu (☰) in top-left
2. **Go to:** "APIs & Services" → "Library"
3. **Search:** "Maps JavaScript API"
4. **Click** on it
5. **Click** "Enable" button

### 2. Create API Key (1 minute)

1. **Go to:** "APIs & Services" → "Credentials"
2. **Click:** "+ CREATE CREDENTIALS" (top of page)
3. **Select:** "API key"
4. **Copy** the key that appears (starts with `AIza...`)

### 3. Restrict API Key (1 minute) - IMPORTANT!

1. **Click** "Edit API key" or pencil icon
2. **Under "API restrictions":**
   - Select "Restrict key"
   - Check these:
     - ✅ Maps JavaScript API
     - ✅ Maps Embed API
     - ✅ Geocoding API
3. **Click** "Save"

### 4. Add to Your Project (1 minute)

**Backend `.env`:**
```bash
# Open: bulk-email-system/backend/.env
# Find this line:
GOOGLE_MAPS_API_KEY=paste_your_key_here

# Replace with your actual key:
GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

**Frontend `.env`:**
```bash
# Open: bulk-email-system/frontend/.env
# Find this line:
REACT_APP_GOOGLE_MAPS_API_KEY=paste_your_key_here

# Replace with your actual key:
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### 5. Restart Your Servers

**Backend:**
```bash
# Stop (Ctrl+C) and restart
cd bulk-email-system/backend
npm start
```

**Frontend:**
```bash
# Stop (Ctrl+C) and restart
cd bulk-email-system/frontend
npm start
```

### 6. Test Bus Tracking

1. Go to `http://localhost:3000`
2. Login
3. Go to "My Bookings"
4. Click "Track Bus" on any booking
5. You should see a Google Map with bus location!

---

## ✅ Success!

Your bus tracking now shows real Google Maps!

---

## 🎯 What's Next?

Now you have:
- ✅ RapidAPI (trains/flights)
- ✅ Google Maps (bus tracking)
- ✅ Email system
- ✅ Security features

**Ready to deploy?**

---

## 💰 Cost

**Google Maps Free Tier:**
- 28,000 map loads per month FREE
- After that: $7 per 1,000 loads
- For most apps: Stays FREE

**Your current usage:** $0/month

---

## 🆘 Troubleshooting

**Map not showing?**
- Check API key is correct in both `.env` files
- Make sure you enabled Maps JavaScript API
- Restart both servers

**"This page can't load Google Maps correctly"**
- API key restrictions too strict
- Add your domain to allowed referrers

**Still not working?**
- Check browser console for errors
- Verify API key is active in Google Cloud Console

---

## 📝 Quick Reference

**Your API Key Location:**
- Backend: `bulk-email-system/backend/.env`
- Frontend: `bulk-email-system/frontend/.env`

**Google Cloud Console:**
- [console.cloud.google.com](https://console.cloud.google.com)

**Check Usage:**
- Google Cloud Console → APIs & Services → Dashboard

---

**Done? Let's deploy!** 🚀

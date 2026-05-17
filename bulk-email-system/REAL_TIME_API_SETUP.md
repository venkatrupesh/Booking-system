# Real-Time Travel API Integration Guide

## Overview
This guide explains how to integrate real-time bus, train, and flight data from actual travel providers.

## 🚀 Quick Start (Development Mode)

The system currently works with **realistic mock data** that simulates real API responses. This allows you to:
- Develop and test all features
- Demo the product to users/investors
- Keep costs at zero during development

## 🔌 Production API Integration

### 1. RapidAPI Setup (Recommended)

RapidAPI provides access to multiple travel APIs through a single platform.

#### Step 1: Create RapidAPI Account
1. Visit [https://rapidapi.com/](https://rapidapi.com/)
2. Sign up for a free account
3. Navigate to your dashboard

#### Step 2: Subscribe to Travel APIs

**For Train Data (IRCTC):**
- API: [IRCTC API](https://rapidapi.com/IRCTCAPI/api/irctc1)
- Features: Train search, schedule, seat availability, PNR status
- Pricing: Free tier available (100 requests/month)
- Paid plans: Starting from $10/month

**For Flight Data:**
- API: [Aviation Edge](https://rapidapi.com/aviation-edge/api/aviation-edge-flight-tracker)
- Features: Real-time flight tracking, schedules, prices
- Pricing: Free tier (500 requests/month)
- Paid plans: Starting from $9.99/month

**For Bus Data:**
- API: [ZuelPay Bus API](https://zuelpay.in/BUS_BOOKING_API)
- Features: Bus search, seat availability, booking
- Contact: Business partnership required
- Alternative: Use mock data until partnership established

#### Step 3: Get Your API Key
1. Subscribe to the APIs you need
2. Copy your RapidAPI key from the dashboard
3. Add to your `.env` file:

```env
RAPIDAPI_KEY=your_rapidapi_key_here
```

### 2. Google Maps API (For Bus Tracking)

#### Setup Instructions:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable these APIs:
   - Maps JavaScript API
   - Maps Embed API
   - Geolocation API
4. Create credentials (API Key)
5. Add to `.env`:

```env
GOOGLE_MAPS_API_KEY=your_google_maps_key_here
```

6. Update `BusTracker.js` with your key:
```javascript
src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&q=${lat},${lng}`}
```

### 3. Direct Integration with Travel Providers

For production-grade booking systems, you'll need direct partnerships:

#### RedBus/AbhiBus Integration
- **Requirements:**
  - Business registration
  - Travel agency license
  - Insurance coverage
  - API access agreement
- **Contact:** Business development teams
- **Cost:** Revenue sharing model (typically 5-10% commission)

#### IRCTC Official API
- **Requirements:**
  - IRCTC authorized partner status
  - Government compliance
  - Security audit
- **Contact:** [IRCTC Partner Portal](https://www.irctc.co.in/)
- **Cost:** License fees + transaction charges

#### Flight Booking APIs
**Option 1: Amadeus**
- Website: [https://developers.amadeus.com/](https://developers.amadeus.com/)
- Free tier: 2,000 API calls/month
- Production: Custom pricing

**Option 2: Skyscanner API**
- Website: [https://partners.skyscanner.net/](https://partners.skyscanner.net/)
- Requires partnership application
- Revenue sharing model

## 📊 Current Implementation

### Mock Data Features
The system currently provides realistic mock data for:

✅ **Bus Booking**
- Multiple operators (VRL, RedBus Express, SRS, etc.)
- Real-time seat availability simulation
- Pricing based on seat type
- Boarding/dropping points for 10 major cities

✅ **Train Search** (via travelApiService.js)
- IRCTC-style train data
- Multiple classes (1A, 2A, 3A, SL)
- Realistic schedules and pricing
- Seat availability

✅ **Flight Search** (via travelApiService.js)
- Major Indian airlines (IndiGo, Air India, SpiceJet, Vistara)
- Economy and Business class
- Real-time pricing simulation

✅ **Bus Tracking**
- GPS coordinates simulation
- Speed and ETA calculation
- Google Maps integration ready

✅ **Feedback System**
- Email notifications
- Rating system
- Category-based feedback

### Switching to Real APIs

When you're ready to use real APIs, simply:

1. Add API keys to `.env`:
```env
RAPIDAPI_KEY=your_key_here
GOOGLE_MAPS_API_KEY=your_key_here
ADMIN_EMAIL=admin@yourdomain.com
```

2. The system automatically switches from mock to real data when API keys are detected.

3. No code changes needed! The `travelApiService.js` handles fallback automatically.

## 🔐 Security Best Practices

1. **Never commit API keys** to version control
2. **Use environment variables** for all sensitive data
3. **Implement rate limiting** to prevent API abuse
4. **Add authentication** to all booking endpoints
5. **Validate all user inputs** before API calls
6. **Log API errors** for monitoring

## 💰 Cost Estimation

### Development Phase (Current)
- **Cost:** $0/month
- **Features:** Full functionality with mock data
- **Limitations:** No real bookings

### MVP Launch (RapidAPI)
- **Cost:** ~$50-100/month
- **APIs:** IRCTC + Aviation Edge + Google Maps
- **Capacity:** ~5,000 searches/month
- **Best for:** Testing with real users

### Production (Direct Integration)
- **Cost:** Variable (commission-based)
- **APIs:** Direct partnerships with RedBus, IRCTC, Airlines
- **Capacity:** Unlimited
- **Best for:** Full-scale business

## 📝 Testing Checklist

Before going live with real APIs:

- [ ] Test API key authentication
- [ ] Verify rate limits
- [ ] Test error handling
- [ ] Implement retry logic
- [ ] Add request caching
- [ ] Monitor API costs
- [ ] Set up alerts for failures
- [ ] Test payment integration
- [ ] Verify email notifications
- [ ] Test bus tracking accuracy

## 🆘 Support

### API Issues
- RapidAPI Support: [https://rapidapi.com/support](https://rapidapi.com/support)
- Google Maps Support: [https://developers.google.com/maps/support](https://developers.google.com/maps/support)

### Business Partnerships
- RedBus: Contact through their business portal
- IRCTC: [https://www.irctc.co.in/nget/contact-us](https://www.irctc.co.in/nget/contact-us)
- Airlines: Contact individual airline business development teams

## 🎯 Roadmap

**Phase 1: Current** ✅
- Mock data implementation
- UI/UX complete
- Email system working
- Feedback system

**Phase 2: MVP** (Next)
- RapidAPI integration
- Google Maps tracking
- Real-time data

**Phase 3: Production** (Future)
- Direct API partnerships
- Payment gateway
- Advanced features

---

**Note:** The current system is production-ready for demo purposes. You can show it to investors, test with users, and validate your business model before investing in expensive API partnerships.

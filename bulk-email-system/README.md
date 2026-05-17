# 🎫 BookEase - Complete Travel Booking Platform

A full-stack travel booking platform with real-time tracking, feedback system, and email automation.

## ✨ Features

### 🚌 Bus Booking
- Search buses between 10+ major cities
- Multiple operators (VRL, RedBus Express, SRS, KPN, etc.)
- Seat type selection (Sleeper, Seater, Semi-Sleeper)
- Boarding/dropping point selection
- Real-time seat availability
- PDF ticket generation
- Email confirmation with ticket attachment

### 🚆 Train Booking (Ready for Integration)
- IRCTC-style train search
- Multiple classes (1A, 2A, 3A, SL)
- Train schedule and availability
- PNR status checking
- Ready for RapidAPI integration

### ✈️ Flight Booking (Ready for Integration)
- Major Indian airlines support
- Economy and Business class
- Real-time pricing
- Flight tracking
- Ready for Aviation Edge API

### 📍 Live Bus Tracking
- Real-time GPS tracking
- Google Maps integration
- Speed and ETA display
- Next stop information
- 30-second auto-refresh

### 💬 Feedback System
- Star rating (1-5)
- Category-based feedback
- Email notifications to user and admin
- Feedback history tracking

### 🔐 Authentication & Security
- JWT-based authentication
- Bcrypt password hashing
- Protected routes
- Session management

### 📧 Email Automation
- BullMQ queue system
- Redis-backed job processing
- Booking confirmations
- PDF ticket attachments
- Feedback acknowledgments
- Admin notifications

## 🏗️ Tech Stack

### Frontend
- **React** 18.x
- **React Router** for navigation
- **Axios** for API calls
- **React Toastify** for notifications
- **CSS3** with modern design

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **Redis** for queue management
- **BullMQ** for job processing
- **Nodemailer** for emails
- **PDFKit** for ticket generation
- **QRCode** for ticket QR codes
- **JWT** for authentication
- **Bcrypt** for password hashing

### APIs & Services
- **RapidAPI** (IRCTC, Aviation Edge)
- **Google Maps API** (Bus tracking)
- **Nodemailer** (Email service)

## 📦 Installation

### Prerequisites
- Node.js 14+ and npm
- MongoDB 4.4+
- Redis 6+

### Backend Setup

1. Navigate to backend directory:
```bash
cd bulk-email-system/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure environment variables:
```env
MONGODB_URI=mongodb://localhost:27017/bulk-email-system
REDIS_HOST=localhost
REDIS_PORT=6379
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
JWT_SECRET=your-secret-key
PORT=5000
```

5. Start MongoDB:
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

6. Start Redis:
```bash
# Windows
redis-server

# Linux/Mac
sudo systemctl start redis
```

7. Start the backend server:
```bash
npm start
```

8. Start the worker (in a new terminal):
```bash
node worker.js
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd bulk-email-system/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables:
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

5. Start the development server:
```bash
npm start
```

6. Open browser at `http://localhost:3000`

## 🚀 Quick Start

### Create a Test User

```bash
cd bulk-email-system/backend
node seed-users.js
```

This creates a test user:
- Email: test@example.com
- Password: password123

### Test Bus Booking

1. Register/Login at `http://localhost:3000`
2. Click "Start Booking Now"
3. Fill in journey details
4. Select a bus
5. Enter passenger details
6. Confirm booking
7. Check your email for PDF ticket

### Test Feedback System

1. Go to `http://localhost:3000/feedback`
2. Fill in the feedback form
3. Submit
4. Check email for confirmation

### Test Bus Tracking

1. Go to "My Bookings"
2. Click "Track Bus" on an active booking
3. View real-time location on Google Maps

## 📁 Project Structure

```
bulk-email-system/
├── backend/
│   ├── models/           # MongoDB schemas
│   │   ├── User.js
│   │   ├── Customer.js
│   │   ├── EnhancedBooking.js
│   │   ├── Campaign.js
│   │   └── Feedback.js
│   ├── routes/           # API routes
│   │   ├── authRoutes.js
│   │   ├── travelRoutes.js
│   │   ├── feedbackRoutes.js
│   │   └── userRoutes.js
│   ├── services/         # Business logic
│   │   └── travelApiService.js
│   ├── utils/            # Utilities
│   │   └── generateTicketPDF.js
│   ├── server.js         # Express server
│   ├── worker.js         # BullMQ worker
│   ├── queue.js          # Queue configuration
│   └── db.js             # Database connection
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── Auth/
│   │   │   ├── Navbar/
│   │   │   ├── BusTracker.js
│   │   │   └── FeedbackForm.js
│   │   ├── pages/        # Page components
│   │   │   ├── Home.js
│   │   │   ├── BusBooking.js
│   │   │   ├── MyBookings.js
│   │   │   ├── Profile.js
│   │   │   └── Feedback.js
│   │   ├── App.js
│   │   └── index.js
│   └── public/
└── docs/
    ├── REAL_TIME_API_SETUP.md
    └── PAYMENT_SETUP_GUIDE.md
```

## 🔌 API Integration

### Current Status
- ✅ Mock data for all features (development)
- ⏳ RapidAPI integration ready (add API key)
- ⏳ Google Maps ready (add API key)
- ⏳ Direct partnerships (future)

### Enable Real-Time Data

1. Get RapidAPI key from [https://rapidapi.com/](https://rapidapi.com/)
2. Subscribe to IRCTC and Aviation Edge APIs
3. Add to `.env`:
```env
RAPIDAPI_KEY=your_key_here
```

4. System automatically switches to real data!

See [REAL_TIME_API_SETUP.md](./REAL_TIME_API_SETUP.md) for detailed instructions.

## 📧 Email Configuration

### Gmail Setup

1. Enable 2-Factor Authentication
2. Generate App Password:
   - Go to Google Account Settings
   - Security → 2-Step Verification
   - App passwords → Generate
3. Add to `.env`:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-digit-app-password
```

## 🗺️ Google Maps Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project
3. Enable Maps JavaScript API
4. Create API key
5. Add to frontend `.env`:
```env
REACT_APP_GOOGLE_MAPS_API_KEY=your_key_here
```

## 🧪 Testing

### Test Email System
```bash
cd bulk-email-system
node test-email.js
```

### Test Database Connection
```bash
cd bulk-email-system
node test-db-connection.js
```

### Test Bus Booking Endpoint
```bash
cd bulk-email-system
node test-bus-endpoint.js
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Bookings
- `POST /api/bookings/bus` - Create bus booking
- `GET /api/bookings` - Get user bookings

### Travel Data
- `GET /api/travel/trains/search` - Search trains
- `GET /api/travel/trains/:trainNumber/schedule` - Train schedule
- `GET /api/travel/flights/search` - Search flights
- `GET /api/travel/bus/track/:bookingId` - Track bus

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all feedback (admin)

## 🎨 Design Philosophy

- **Clean & Professional** - Inspired by Google, Stripe, Linear
- **Simple Color Palette** - Primary blue (#2563eb), gray text, white backgrounds
- **No Gradients** - Except for headers (subtle blue gradient)
- **Realistic** - Looks like a production travel booking site
- **Mobile Responsive** - Works on all devices

## 🔒 Security Features

- JWT authentication
- Password hashing with bcrypt
- Protected API routes
- Input validation
- SQL injection prevention
- XSS protection
- CORS configuration
- Rate limiting ready

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables
2. Deploy from Git
3. Add MongoDB Atlas connection
4. Add Redis Cloud instance

### Frontend (Vercel/Netlify)
1. Connect GitHub repo
2. Set build command: `npm run build`
3. Set environment variables
4. Deploy

## 📈 Roadmap

### Phase 1: MVP ✅
- [x] Bus booking system
- [x] Email automation
- [x] PDF ticket generation
- [x] Authentication
- [x] Feedback system
- [x] Bus tracking UI

### Phase 2: Integration (Current)
- [ ] RapidAPI integration
- [ ] Google Maps live tracking
- [ ] Payment gateway
- [ ] SMS notifications

### Phase 3: Scale
- [ ] Direct API partnerships
- [ ] Mobile app
- [ ] Advanced analytics
- [ ] Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 💬 Support

- Email: support@bookease.com
- Documentation: See `/docs` folder
- Issues: GitHub Issues

## 🙏 Acknowledgments

- React team for amazing framework
- MongoDB for flexible database
- Redis for reliable queue system
- RapidAPI for travel data access

---

**Built with ❤️ for travelers**

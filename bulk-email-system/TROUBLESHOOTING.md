# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. Feedback Form - 500 Internal Server Error

**Symptoms:**
- POST http://localhost:5000/api/feedback returns 500 error
- Console shows "Internal Server Error"

**Cause:**
- Backend server not restarted after adding new routes
- emailQueue import issue (FIXED)

**Solution:**
```bash
# Stop backend server (Ctrl+C)
# Restart it
cd bulk-email-system/backend
npm start

# Make sure worker is running
node worker.js
```

---

### 2. Redis Connection Error

**Symptoms:**
```
Error: connect ECONNREFUSED 127.0.0.1:6379
```

**Cause:**
Redis server is not running

**Solution:**
```bash
# Start Redis
redis-server

# Or on Windows with Redis as service
net start Redis
```

**Verify Redis is running:**
```bash
redis-cli ping
# Should return: PONG
```

---

### 3. MongoDB Connection Error

**Symptoms:**
```
MongoNetworkError: failed to connect to server
```

**Cause:**
MongoDB is not running

**Solution:**
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod

# Or start manually
mongod --dbpath /path/to/data
```

**Verify MongoDB is running:**
```bash
mongo
# Should open MongoDB shell
```

---

### 4. Port Already in Use

**Symptoms:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Cause:**
Another process is using port 5000

**Solution:**
```bash
# Find the process
netstat -ano | findstr :5000

# Kill it (replace PID with actual number)
taskkill /PID <PID> /F

# Or change port in .env
PORT=5001
```

---

### 5. Email Not Sending

**Symptoms:**
- Booking confirmed but no email received
- Worker shows errors

**Possible Causes & Solutions:**

**A. Gmail App Password Not Set**
```bash
# Check .env file
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-digit-app-password  # NOT your regular password!
```

**How to get App Password:**
1. Go to Google Account Settings
2. Security → 2-Step Verification (enable it)
3. App passwords → Generate
4. Copy the 16-digit password
5. Add to .env

**B. Worker Not Running**
```bash
# Start worker in separate terminal
cd bulk-email-system/backend
node worker.js
```

**C. Queue Connection Issue**
```bash
# Make sure Redis is running
redis-cli ping

# Check worker logs for errors
```

---

### 6. Authentication Issues

**Symptoms:**
- "Please login to book tickets" even after logging in
- Redirected to login page repeatedly

**Solution:**
```bash
# Clear browser localStorage
# In browser console:
localStorage.clear()

# Then login again
```

**Or check token:**
```javascript
// In browser console
console.log(localStorage.getItem('token'))
// Should show a JWT token
```

---

### 7. PDF Ticket Not Generated

**Symptoms:**
- Email received but no PDF attachment
- Worker shows PDF generation errors

**Solution:**
```bash
# Install missing dependencies
cd bulk-email-system/backend
npm install pdfkit qrcode

# Restart worker
node worker.js
```

---

### 8. Bus Tracking Not Working

**Symptoms:**
- "Unable to fetch bus location"
- Map not loading

**Possible Causes:**

**A. Google Maps API Key Missing**
```bash
# Add to frontend/.env
REACT_APP_GOOGLE_MAPS_API_KEY=your_key_here
```

**B. Backend Route Not Working**
```bash
# Test the endpoint
curl http://localhost:5000/api/travel/bus/track/BUS1234567890

# Should return location data
```

---

### 9. Frontend Not Loading

**Symptoms:**
- Blank page
- Console errors

**Solution:**
```bash
# Clear npm cache
cd bulk-email-system/frontend
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Restart
npm start
```

---

### 10. CORS Errors

**Symptoms:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
Check backend server.js has CORS enabled:
```javascript
const cors = require('cors');
app.use(cors());
```

Or specify origin:
```javascript
app.use(cors({
  origin: 'http://localhost:3000'
}));
```

---

## Quick Diagnostics

### Check All Services Status

```bash
# MongoDB
mongo --eval "db.adminCommand('ping')"

# Redis
redis-cli ping

# Backend
curl http://localhost:5000/

# Frontend
curl http://localhost:3000/
```

### View Logs

```bash
# Backend logs
cd bulk-email-system/backend
npm start
# Watch for errors

# Worker logs
node worker.js
# Watch for job processing

# MongoDB logs
# Windows: C:\Program Files\MongoDB\Server\X.X\log\mongod.log
# Linux: /var/log/mongodb/mongod.log
```

---

## Complete Reset

If nothing works, try a complete reset:

```bash
# 1. Stop all services
# Press Ctrl+C in all terminals

# 2. Clear Redis
redis-cli FLUSHALL

# 3. Drop MongoDB database
mongo
use bulk-email-system
db.dropDatabase()
exit

# 4. Reinstall dependencies
cd bulk-email-system/backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install

# 5. Restart everything
cd ../backend
npm start

# New terminal
node worker.js

# New terminal
cd ../frontend
npm start
```

---

## Environment Variables Checklist

### Backend (.env)
```bash
✓ MONGODB_URI=mongodb://localhost:27017/bulk-email-system
✓ REDIS_HOST=localhost
✓ REDIS_PORT=6379
✓ EMAIL_USER=your-email@gmail.com
✓ EMAIL_PASS=your-app-password
✓ JWT_SECRET=your-secret-key
✓ PORT=5000
```

### Frontend (.env)
```bash
✓ REACT_APP_API_URL=http://localhost:5000
✓ REACT_APP_GOOGLE_MAPS_API_KEY=your-key (optional)
```

---

## Getting Help

### Check Documentation
- README.md - Complete setup guide
- REAL_TIME_API_SETUP.md - API integration
- FEATURES_COMPLETED.md - Feature list

### Debug Mode
Enable detailed logging:
```javascript
// In backend server.js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

### Test Individual Components
```bash
# Test email
node test-email.js

# Test database
node test-db-connection.js

# Test feedback
node test-feedback-endpoint.js

# Test bus booking
node test-bus-endpoint.js
```

---

## Still Having Issues?

1. Check all services are running:
   - MongoDB ✓
   - Redis ✓
   - Backend ✓
   - Worker ✓
   - Frontend ✓

2. Check .env files are configured

3. Check console logs for specific errors

4. Try the complete reset procedure above

5. Check if ports are available (5000, 3000, 27017, 6379)

---

**Most issues are resolved by simply restarting the backend server!** 🔄

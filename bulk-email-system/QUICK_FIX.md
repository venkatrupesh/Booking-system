# Quick Fix for Feedback Error

## Issue
The feedback endpoint returns 500 error because the `emailQueue` import was incorrect.

## Fix Applied
✅ Updated `backend/routes/feedbackRoutes.js` to correctly import emailQueue

## Steps to Resolve

### 1. Stop the Backend Server
Press `Ctrl+C` in the terminal running the backend server

### 2. Restart the Backend Server
```bash
cd bulk-email-system/backend
npm start
```

### 3. Make Sure Worker is Running
In a separate terminal:
```bash
cd bulk-email-system/backend
node worker.js
```

### 4. Test the Feedback Endpoint
```bash
cd bulk-email-system
node test-feedback-endpoint.js
```

### 5. Try the Feedback Form Again
Go to `http://localhost:3000/feedback` and submit feedback

## Verification

You should see:
- ✅ Backend server running on port 5000
- ✅ Worker processing jobs
- ✅ Feedback submitted successfully
- ✅ Email sent to user and admin

## Common Issues

### Redis Not Running
**Error:** `ECONNREFUSED 127.0.0.1:6379`

**Fix:**
```bash
redis-server
```

### MongoDB Not Running
**Error:** `MongoNetworkError`

**Fix:**
```bash
net start MongoDB
```

### Port Already in Use
**Error:** `EADDRINUSE :::5000`

**Fix:**
```bash
# Find and kill the process
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Then restart
npm start
```

## Quick Restart All Services

Use the provided batch file:
```bash
cd bulk-email-system
start-all.bat
```

This will:
1. Check and start MongoDB
2. Check Redis
3. Start backend server
4. Start worker
5. Start frontend

---

**The fix is complete. Just restart the backend server and it will work!** ✅

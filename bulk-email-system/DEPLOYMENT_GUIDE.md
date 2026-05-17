# 🚀 Deployment Guide - BookEase

## Complete Step-by-Step Deployment Instructions

---

## 🎯 Deployment Options

You have 3 main options for deploying BookEase:

1. **Option 1**: Separate deployments (Recommended)
   - Frontend: Vercel/Netlify
   - Backend: Heroku/Railway/Render

2. **Option 2**: Full-stack on Vercel (Simpler but limited)
   - Both frontend and backend on Vercel

3. **Option 3**: VPS/Cloud Server (Most control)
   - AWS EC2, DigitalOcean, etc.

---

## 📋 Pre-Deployment Checklist

### 1. Environment Variables Setup

#### Backend Environment Variables:
```env
# Email Configuration
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-app-specific-password

# Database
MONGO_URI=your-mongodb-atlas-uri

# JWT Secret (Generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this

# Admin Credentials
ADMIN_EMAIL=admin@bookease.com
ADMIN_PASSWORD=change-this-strong-password

# Google reCAPTCHA (Get from https://www.google.com/recaptcha/admin)
RECAPTCHA_SECRET_KEY=your-recaptcha-secret-key

# Optional APIs
RAPIDAPI_KEY=your-rapidapi-key
GOOGLE_MAPS_API_KEY=your-google-maps-key
FAST2SMS_API_KEY=your-fast2sms-key
```

#### Frontend Environment Variables:
```env
# API URL (Your backend URL)
REACT_APP_API_URL=https://your-backend-url.com

# Google reCAPTCHA Site Key
REACT_APP_RECAPTCHA_SITE_KEY=your-recaptcha-site-key

# Optional
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

---

## 🚀 Option 1: Separate Deployments (RECOMMENDED)

### Step 1: Deploy Backend to Railway

#### Why Railway?
- Free tier available
- Easy MongoDB integration
- Automatic HTTPS
- Simple deployment

#### Instructions:

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account
   - Select your repository

3. **Configure Backend**
   - Select `backend` folder as root directory
   - Railway will auto-detect Node.js

4. **Add Environment Variables**
   - Go to "Variables" tab
   - Add all backend environment variables (see above)
   - **IMPORTANT**: Update `MONGO_URI` with production MongoDB

5. **Deploy**
   - Railway will automatically deploy
   - Get your backend URL: `https://your-app.railway.app`

6. **Update CORS Settings**
   - In `backend/server.js`, update CORS to allow your frontend domain:
   ```javascript
   app.use(cors({
     origin: ['https://your-frontend-url.vercel.app', 'http://localhost:3000'],
     credentials: true
   }));
   ```

### Step 2: Deploy Frontend to Vercel

#### Instructions:

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Import your GitHub repository
   - Select `frontend` folder as root directory

3. **Configure Build Settings**
   - Framework Preset: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

4. **Add Environment Variables**
   - Go to "Settings" → "Environment Variables"
   - Add:
     ```
     REACT_APP_API_URL=https://your-backend-url.railway.app
     REACT_APP_RECAPTCHA_SITE_KEY=your-site-key
     REACT_APP_GOOGLE_MAPS_API_KEY=your-maps-key
     ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Get your frontend URL: `https://your-app.vercel.app`

6. **Update reCAPTCHA Domain**
   - Go to https://www.google.com/recaptcha/admin
   - Add your Vercel domain to allowed domains

---

## 🚀 Option 2: Backend to Heroku

### Step 1: Deploy Backend to Heroku

#### Instructions:

1. **Install Heroku CLI**
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd bulk-email-system/backend
   heroku create your-app-name
   ```

4. **Add MongoDB**
   ```bash
   # Option 1: Use MongoDB Atlas (Recommended)
   # Get connection string from https://cloud.mongodb.com
   
   # Option 2: Use Heroku MongoDB addon
   heroku addons:create mongolab:sandbox
   ```

5. **Set Environment Variables**
   ```bash
   heroku config:set EMAIL_USER=your-email@gmail.com
   heroku config:set EMAIL_PASS=your-app-password
   heroku config:set MONGO_URI=your-mongodb-uri
   heroku config:set JWT_SECRET=your-jwt-secret
   heroku config:set ADMIN_EMAIL=admin@bookease.com
   heroku config:set ADMIN_PASSWORD=your-admin-password
   heroku config:set RECAPTCHA_SECRET_KEY=your-secret-key
   ```

6. **Create Procfile**
   ```bash
   echo "web: node server.js" > Procfile
   ```

7. **Deploy**
   ```bash
   git init
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

8. **Get Backend URL**
   ```bash
   heroku open
   # Your backend URL: https://your-app-name.herokuapp.com
   ```

---

## 🚀 Option 3: Full Stack on VPS (AWS EC2, DigitalOcean)

### Step 1: Setup Server

1. **Create Server Instance**
   - Ubuntu 20.04 LTS recommended
   - Minimum 1GB RAM

2. **Connect via SSH**
   ```bash
   ssh root@your-server-ip
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Install MongoDB**
   ```bash
   # Or use MongoDB Atlas (recommended)
   ```

5. **Install PM2**
   ```bash
   sudo npm install -g pm2
   ```

### Step 2: Deploy Application

1. **Clone Repository**
   ```bash
   git clone your-repo-url
   cd bulk-email-system
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   nano .env
   # Add all environment variables
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   
   # Create .env file
   nano .env
   # Add REACT_APP_API_URL=http://your-server-ip:5000
   
   # Build
   npm run build
   ```

4. **Start Backend with PM2**
   ```bash
   cd ../backend
   pm2 start server.js --name bookease-backend
   pm2 save
   pm2 startup
   ```

5. **Setup Nginx**
   ```bash
   sudo apt install nginx
   
   # Create Nginx config
   sudo nano /etc/nginx/sites-available/bookease
   ```

   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       # Frontend
       location / {
           root /path/to/bulk-email-system/frontend/build;
           try_files $uri /index.html;
       }

       # Backend API
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/bookease /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **Setup SSL (HTTPS)**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## 🔧 Common Deployment Issues & Fixes

### Issue 1: NOT_FOUND Error on Vercel

**Problem**: Vercel can't find your files

**Solution**:
1. Make sure `vercel.json` is in the root directory
2. Check that paths in `vercel.json` are correct
3. Ensure `frontend/build` directory exists after build

### Issue 2: CORS Errors

**Problem**: Frontend can't connect to backend

**Solution**:
```javascript
// In backend/server.js
app.use(cors({
  origin: [
    'https://your-frontend-url.vercel.app',
    'http://localhost:3000'
  ],
  credentials: true
}));
```

### Issue 3: Environment Variables Not Working

**Problem**: App can't access environment variables

**Solution**:
1. Check variable names (must start with `REACT_APP_` for frontend)
2. Rebuild after adding variables
3. Verify variables in deployment platform dashboard

### Issue 4: MongoDB Connection Failed

**Problem**: Can't connect to MongoDB

**Solution**:
1. Use MongoDB Atlas (cloud database)
2. Whitelist all IPs (0.0.0.0/0) in Atlas
3. Check connection string format
4. Ensure database user has correct permissions

### Issue 5: Build Fails

**Problem**: Build process fails

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## ✅ Post-Deployment Checklist

### 1. Test All Features
- [ ] User registration with email verification
- [ ] Login/logout
- [ ] Password reset
- [ ] Booking functionality
- [ ] Admin dashboard
- [ ] Payment integration (if added)

### 2. Update Production Settings
- [ ] Change JWT_SECRET to strong random string
- [ ] Update ADMIN_PASSWORD
- [ ] Add production domain to reCAPTCHA
- [ ] Configure email service for production
- [ ] Set up MongoDB backups

### 3. Security
- [ ] Enable HTTPS (SSL certificate)
- [ ] Set secure CORS origins
- [ ] Enable rate limiting
- [ ] Set up monitoring (Sentry, LogRocket)
- [ ] Configure firewall rules

### 4. Performance
- [ ] Enable caching
- [ ] Optimize images
- [ ] Minify assets
- [ ] Set up CDN (optional)

### 5. Monitoring
- [ ] Set up error tracking
- [ ] Configure uptime monitoring
- [ ] Set up analytics
- [ ] Enable logging

---

## 📊 Recommended Deployment Stack

### Free Tier (Best for Testing):
- **Frontend**: Vercel (Free)
- **Backend**: Railway (Free tier)
- **Database**: MongoDB Atlas (Free tier - 512MB)
- **Email**: Gmail SMTP (Free)

### Production (Recommended):
- **Frontend**: Vercel Pro ($20/month)
- **Backend**: Railway Pro ($5/month) or Heroku ($7/month)
- **Database**: MongoDB Atlas M10 ($57/month)
- **Email**: SendGrid ($15/month) or AWS SES (Pay as you go)

---

## 🆘 Need Help?

### Common Commands:

**Check Backend Logs (Railway)**:
```bash
# In Railway dashboard → Deployments → View Logs
```

**Check Frontend Logs (Vercel)**:
```bash
# In Vercel dashboard → Deployments → View Function Logs
```

**Restart Backend (Railway)**:
```bash
# In Railway dashboard → Settings → Restart
```

**Redeploy Frontend (Vercel)**:
```bash
# In Vercel dashboard → Deployments → Redeploy
```

---

## 🎉 Success!

Once deployed, your BookEase platform will be live at:
- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-app.railway.app
- **Admin**: https://your-app.vercel.app/admin/login

**Test everything thoroughly before sharing with users!**

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Heroku Documentation](https://devcenter.heroku.com)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
- [Nginx Documentation](https://nginx.org/en/docs/)

---

**Built with ❤️ for BookEase**
**Ready for Production Deployment! 🚀**

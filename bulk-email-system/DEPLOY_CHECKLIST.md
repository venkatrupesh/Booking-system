# ✅ Deployment Checklist - BookEase

## Quick Reference Guide

---

## 🎯 Recommended Deployment Method

**Deploy Frontend and Backend Separately** (Easiest & Most Reliable)

- **Frontend**: Vercel (Free)
- **Backend**: Railway (Free)
- **Database**: MongoDB Atlas (Free)

**Total Time**: ~15 minutes

---

## 📋 Step-by-Step Checklist

### Phase 1: Setup MongoDB Atlas (5 minutes)

- [ ] Go to https://cloud.mongodb.com
- [ ] Create free account
- [ ] Create new cluster (M0 Free tier)
- [ ] Create database user
- [ ] Whitelist all IPs (0.0.0.0/0)
- [ ] Get connection string
- [ ] Save connection string for later

**Connection String Format**:
```
mongodb+srv://username:password@cluster.mongodb.net/emailAutomation
```

---

### Phase 2: Deploy Backend to Railway (5 minutes)

- [ ] Go to https://railway.app
- [ ] Sign up with GitHub
- [ ] Click "New Project"
- [ ] Select "Deploy from GitHub repo"
- [ ] Choose your repository
- [ ] Set root directory to `backend`
- [ ] Add environment variables:

```env
EMAIL_USER=rushirupesh578@gmail.com
EMAIL_PASS=ptefhcrpmurcechs
MONGO_URI=mongodb+srv://your-atlas-connection-string
JWT_SECRET=change-this-to-random-string-in-production
ADMIN_EMAIL=admin@bookease.com
ADMIN_PASSWORD=change-this-strong-password
RECAPTCHA_SECRET_KEY=6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe
RAPIDAPI_KEY=0773009be9msh34ed3fc5e90fe59bfd03f7jsnfcb0adcfc797
GOOGLE_MAPS_API_KEY=AIzaSyBifnPWXmcUUtD9D3iMAGw_RdQ4Uq9NTjo
```

- [ ] Click "Deploy"
- [ ] Wait for deployment to complete
- [ ] Copy your backend URL (e.g., `https://your-app.railway.app`)
- [ ] Test backend: Visit `https://your-app.railway.app/api/health`

---

### Phase 3: Update reCAPTCHA for Production (2 minutes)

- [ ] Go to https://www.google.com/recaptcha/admin
- [ ] Select your reCAPTCHA
- [ ] Add domains:
  - Your Vercel domain (e.g., `your-app.vercel.app`)
  - Your Railway domain (e.g., `your-app.railway.app`)
- [ ] Save changes

---

### Phase 4: Deploy Frontend to Vercel (5 minutes)

- [ ] Go to https://vercel.com
- [ ] Sign up with GitHub
- [ ] Click "New Project"
- [ ] Import your GitHub repository
- [ ] Set root directory to `frontend`
- [ ] Framework Preset: **Create React App**
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `build`
- [ ] Install Command: `npm install`
- [ ] Add environment variables:

```env
REACT_APP_API_URL=https://your-backend-url.railway.app
REACT_APP_RECAPTCHA_SITE_KEY=6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyBifnPWXmcUUtD9D3iMAGw_RdQ4Uq9NTjo
```

- [ ] Click "Deploy"
- [ ] Wait for deployment to complete
- [ ] Copy your frontend URL (e.g., `https://your-app.vercel.app`)

---

### Phase 5: Update Backend CORS (2 minutes)

You need to update your backend to allow requests from your Vercel frontend.

**File**: `bulk-email-system/backend/server.js`

Find the CORS configuration and update it:

```javascript
app.use(cors({
  origin: [
    'https://your-app.vercel.app',  // Replace with your actual Vercel URL
    'http://localhost:3000'          // Keep for local development
  ],
  credentials: true
}));
```

- [ ] Update CORS with your Vercel URL
- [ ] Commit and push changes
- [ ] Railway will auto-deploy the update

---

### Phase 6: Test Everything (5 minutes)

Visit your frontend URL and test:

- [ ] Homepage loads correctly
- [ ] Can navigate to Register page
- [ ] Can register new account
- [ ] Receive verification email
- [ ] Can verify email
- [ ] Can login
- [ ] Can access protected routes (My Bookings, Profile)
- [ ] Can make a booking
- [ ] Can access admin dashboard (`/admin/login`)
- [ ] Password reset works
- [ ] Password strength meter works
- [ ] Password visibility toggle works
- [ ] All buttons have hover effects

---

## 🔧 Common Issues & Quick Fixes

### Issue 1: "Failed to fetch" or CORS Error

**Problem**: Frontend can't connect to backend

**Fix**:
1. Check `REACT_APP_API_URL` in Vercel environment variables
2. Make sure it matches your Railway backend URL
3. Update CORS in `backend/server.js` with your Vercel URL
4. Redeploy backend on Railway

### Issue 2: "MongoDB connection failed"

**Problem**: Can't connect to database

**Fix**:
1. Make sure you're using MongoDB Atlas connection string (not localhost)
2. Check that IP whitelist includes 0.0.0.0/0
3. Verify database user credentials
4. Test connection string format

### Issue 3: "reCAPTCHA validation failed"

**Problem**: CAPTCHA not working

**Fix**:
1. Add your production domains to reCAPTCHA admin
2. Make sure you're using the correct site key in frontend
3. Make sure you're using the correct secret key in backend
4. For testing, use Google's test keys (already in your .env)

### Issue 4: "Email not sending"

**Problem**: Verification emails not arriving

**Fix**:
1. Check Gmail credentials are correct
2. Make sure "Less secure app access" is enabled (or use App Password)
3. Check spam folder
4. For production, consider using SendGrid or AWS SES

### Issue 5: Build fails on Vercel

**Problem**: Frontend build fails

**Fix**:
```bash
# Locally test the build
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run build

# If it works locally, push to GitHub
# Vercel will auto-deploy
```

---

## 🎉 Success Checklist

Your deployment is successful when:

- [ ] Frontend URL loads without errors
- [ ] Backend API responds (test `/api/health`)
- [ ] Can register and verify email
- [ ] Can login and logout
- [ ] Can make bookings
- [ ] Admin dashboard accessible
- [ ] No console errors
- [ ] All features work as expected

---

## 📊 Your Deployment URLs

Fill these in after deployment:

```
Frontend URL: https://_____________________.vercel.app
Backend URL:  https://_____________________.railway.app
MongoDB:      mongodb+srv://_____________________.mongodb.net
Admin Login:  https://_____________________.vercel.app/admin/login
```

---

## 🔐 Security Checklist (Before Going Live)

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Change `ADMIN_PASSWORD` to a strong password
- [ ] Use production reCAPTCHA keys (not test keys)
- [ ] Enable HTTPS (automatic on Vercel/Railway)
- [ ] Set up MongoDB backups
- [ ] Review and update CORS origins
- [ ] Remove any console.log statements with sensitive data
- [ ] Set up error monitoring (Sentry)
- [ ] Set up uptime monitoring

---

## 📈 Post-Deployment Tasks

### Immediate (Day 1):
- [ ] Test all features thoroughly
- [ ] Share with beta testers
- [ ] Monitor error logs
- [ ] Check email delivery

### Week 1:
- [ ] Set up analytics (Google Analytics)
- [ ] Set up error tracking (Sentry)
- [ ] Monitor performance
- [ ] Collect user feedback

### Month 1:
- [ ] Review and optimize database queries
- [ ] Set up automated backups
- [ ] Plan feature updates
- [ ] Scale resources if needed

---

## 🆘 Need Help?

If you encounter any issues:

1. Check the error message carefully
2. Look in the deployment logs (Railway/Vercel dashboard)
3. Verify all environment variables are set correctly
4. Test backend API directly using Postman or browser
5. Check browser console for frontend errors

**Common Log Locations**:
- Railway: Dashboard → Deployments → View Logs
- Vercel: Dashboard → Deployments → Function Logs
- Browser: F12 → Console tab

---

## 🎊 Congratulations!

Once all checkboxes are complete, your BookEase platform is **LIVE**! 🚀

**Share your deployment URLs**:
- Frontend: `https://your-app.vercel.app`
- Admin: `https://your-app.vercel.app/admin/login`

**Default Admin Credentials**:
- Email: `admin@bookease.com`
- Password: (the one you set in environment variables)

---

**Built with ❤️ for BookEase**
**Successfully Deployed! 🎉**

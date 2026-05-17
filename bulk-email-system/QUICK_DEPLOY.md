# ⚡ Quick Deploy - 15 Minutes

## Fastest Way to Deploy BookEase

---

## 🎯 3-Step Deployment

### Step 1: MongoDB Atlas (5 min)
1. https://cloud.mongodb.com → Sign up
2. Create cluster (M0 Free)
3. Create user → Whitelist all IPs (0.0.0.0/0)
4. Get connection string → Save it

---

### Step 2: Backend on Railway (5 min)
1. https://railway.app → Sign up with GitHub
2. New Project → Deploy from GitHub
3. Root directory: `backend`
4. Add these variables:
   ```
   MONGO_URI=your-atlas-connection-string
   EMAIL_USER=rushirupesh578@gmail.com
   EMAIL_PASS=ptefhcrpmurcechs
   JWT_SECRET=random-secret-key
   ADMIN_EMAIL=admin@bookease.com
   ADMIN_PASSWORD=your-password
   RECAPTCHA_SECRET_KEY=6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe
   ```
5. Deploy → Copy backend URL

---

### Step 3: Frontend on Vercel (5 min)
1. https://vercel.com → Sign up with GitHub
2. New Project → Import repo
3. Root directory: `frontend`
4. Framework: Create React App
5. Add these variables:
   ```
   REACT_APP_API_URL=your-railway-backend-url
   REACT_APP_RECAPTCHA_SITE_KEY=6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
   ```
6. Deploy → Done!

---

## ✅ Test It

Visit your Vercel URL:
- Register account
- Verify email
- Login
- Make booking
- Test admin: `/admin/login`

---

## 🔧 If Something Breaks

**CORS Error?**
Update `backend/server.js`:
```javascript
app.use(cors({
  origin: ['https://your-app.vercel.app']
}));
```
Push to GitHub → Railway auto-deploys

**MongoDB Error?**
- Use Atlas connection string (not localhost)
- Whitelist all IPs in Atlas

**Build Error?**
```bash
cd frontend
rm -rf node_modules
npm install
npm run build
```

---

## 🎉 Done!

Your app is live at:
- **Frontend**: https://your-app.vercel.app
- **Admin**: https://your-app.vercel.app/admin/login

**That's it! 15 minutes total.** 🚀

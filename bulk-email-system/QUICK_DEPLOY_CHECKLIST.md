# ⚡ Quick Deploy Checklist (30 Minutes)

## Before You Start

**Do you have:**
- [ ] GitHub account
- [ ] Your code pushed to GitHub
- [ ] Email credentials working locally

**If NO to any:** Set these up first!

---

## 🚀 Deploy in 30 Minutes

### Step 1: Railway (Backend) - 10 minutes

1. **Go to:** [railway.app](https://railway.app)
2. **Login** with GitHub
3. **New Project** → Deploy from GitHub
4. **Select** your repository
5. **Add MongoDB** (New → Database → MongoDB)
6. **Add Redis** (New → Database → Redis)
7. **Set Variables:**
   ```
   NODE_ENV=production
   MONGO_URI=<copy from Railway>
   REDIS_HOST=<copy from Railway>
   REDIS_PORT=<copy from Railway>
   EMAIL_USER=rushirupesh578@gmail.com
   EMAIL_PASS=ptefhcrpmurcechs
   JWT_SECRET=your-secret-key-123
   RAPIDAPI_KEY=0773009be9msh34ed3fc5e90fe59bfd03f7jsnfcb0adcfc797
   ```
8. **Copy backend URL** (e.g., `https://xxx.railway.app`)

### Step 2: Vercel (Frontend) - 10 minutes

1. **Install Vercel:**
   ```bash
   npm install -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd bulk-email-system/frontend
   vercel
   ```

4. **Add environment variable:**
   ```bash
   vercel env add REACT_APP_API_URL
   # Paste your Railway backend URL
   ```

5. **Deploy to production:**
   ```bash
   vercel --prod
   ```

6. **Copy frontend URL** (e.g., `https://xxx.vercel.app`)

### Step 3: Update CORS - 2 minutes

1. **Go to Railway** → Backend → Variables
2. **Add:**
   ```
   FRONTEND_URL=<your Vercel URL>
   ```
3. **Redeploy** backend

### Step 4: Deploy Worker - 5 minutes

1. **Railway** → New → Empty Service
2. **Connect** same GitHub repo
3. **Set start command:** `node worker.js`
4. **Add** same environment variables
5. **Deploy**

### Step 5: Test - 3 minutes

1. **Visit** your Vercel URL
2. **Register** a new user
3. **Login**
4. **Book** a bus ticket
5. **Check** your email

---

## ✅ Success!

Your app is live at:
- **Frontend:** Your Vercel URL
- **Backend:** Your Railway URL

---

## 🆘 Quick Fixes

**Frontend shows error:**
```bash
# Check Vercel logs
vercel logs
```

**Backend crashes:**
- Check Railway logs
- Verify MongoDB/Redis connected

**Emails not sending:**
- Check worker is running in Railway
- Verify EMAIL_USER and EMAIL_PASS

---

## 💡 Pro Tips

1. **Save your URLs** somewhere safe
2. **Monitor Railway** dashboard for usage
3. **Check Vercel** analytics for traffic
4. **Test on mobile** devices
5. **Share with friends** for feedback

---

**Total Time:** ~30 minutes
**Total Cost:** $0 (free tier)

**Ready? Start with Step 1!** 🚀

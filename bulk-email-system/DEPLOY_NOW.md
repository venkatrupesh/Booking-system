# 🚀 Deploy BookEase to Production (Step-by-Step)

## ✅ Pre-Deployment Checklist

Before deploying, make sure:
- [ ] Backend runs locally without errors
- [ ] Frontend runs locally without errors
- [ ] You can register and login
- [ ] Bus booking works
- [ ] Emails are being sent

**If any of these fail, fix them first!**

---

## 🎯 Deployment Strategy (Easiest & Free)

We'll use:
- **Frontend:** Vercel (Free, Fast, Easy)
- **Backend:** Railway (Free tier, includes MongoDB & Redis)
- **Domain:** Cloudflare (Free SSL & Security)

**Total Cost:** $0 for first 3 months!

---

## 📦 Step 1: Prepare for Deployment

### 1.1 Create Production Environment Files

**Backend `.env.production`:**
```bash
cd bulk-email-system/backend
```

Create `.env.production`:
```env
NODE_ENV=production
PORT=5000

# MongoDB (Railway will provide this)
MONGO_URI=mongodb://...

# Redis (Railway will provide this)
REDIS_HOST=...
REDIS_PORT=...

# Email
EMAIL_USER=rushirupesh578@gmail.com
EMAIL_PASS=ptefhcrpmurcechs

# JWT
JWT_SECRET=your-super-secret-production-key-change-this

# RapidAPI
RAPIDAPI_KEY=0773009be9msh34ed3fc5e90fe59bfd03f7jsnfcb0adcfc797

# Security
CLOUDFLARE_ENABLED=true
TRUST_PROXY=true

# Frontend URL (update after deploying frontend)
FRONTEND_URL=https://your-app.vercel.app
```

**Frontend `.env.production`:**
```bash
cd bulk-email-system/frontend
```

Create `.env.production`:
```env
REACT_APP_API_URL=https://your-backend.railway.app
REACT_APP_ENV=production
```

### 1.2 Add Build Scripts

Check `package.json` has these scripts:

**Backend `package.json`:**
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

**Frontend `package.json`:**
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

---

## 🚂 Step 2: Deploy Backend to Railway

### 2.1 Sign Up for Railway
1. Go to [railway.app](https://railway.app)
2. Click "Login" → "Login with GitHub"
3. Authorize Railway

### 2.2 Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Connect your GitHub account
4. Select your repository
5. Choose `bulk-email-system/backend` folder

### 2.3 Add MongoDB
1. In your project, click "New"
2. Select "Database" → "MongoDB"
3. Wait for deployment
4. Copy the connection string

### 2.4 Add Redis
1. Click "New" again
2. Select "Database" → "Redis"
3. Wait for deployment
4. Copy host and port

### 2.5 Set Environment Variables
1. Click on your backend service
2. Go to "Variables" tab
3. Add all variables from `.env.production`
4. Use the MongoDB and Redis URLs from Railway

**Important Variables:**
```
NODE_ENV=production
MONGO_URI=<from Railway MongoDB>
REDIS_HOST=<from Railway Redis>
REDIS_PORT=<from Railway Redis>
EMAIL_USER=rushirupesh578@gmail.com
EMAIL_PASS=ptefhcrpmurcechs
JWT_SECRET=your-secret-key
RAPIDAPI_KEY=0773009be9msh34ed3fc5e90fe59bfd03f7jsnfcb0adcfc797
```

### 2.6 Deploy
1. Railway will auto-deploy
2. Wait 2-3 minutes
3. Copy your backend URL (e.g., `https://bookease-backend.railway.app`)

### 2.7 Start Worker
1. In Railway, click "New"
2. Select "Empty Service"
3. Connect same GitHub repo
4. Set start command: `node worker.js`
5. Add same environment variables
6. Deploy

---

## ⚡ Step 3: Deploy Frontend to Vercel

### 3.1 Install Vercel CLI
```bash
npm install -g vercel
```

### 3.2 Login to Vercel
```bash
vercel login
```

### 3.3 Deploy Frontend
```bash
cd bulk-email-system/frontend
vercel
```

**Answer the prompts:**
- Set up and deploy? **Y**
- Which scope? **Your account**
- Link to existing project? **N**
- Project name? **bookease** (or your choice)
- Directory? **./** (current directory)
- Override settings? **N**

### 3.4 Set Environment Variables
```bash
vercel env add REACT_APP_API_URL
# Enter your Railway backend URL
```

### 3.5 Deploy to Production
```bash
vercel --prod
```

**Copy your frontend URL** (e.g., `https://bookease.vercel.app`)

### 3.6 Update Backend CORS
Go back to Railway → Backend → Variables:
```
FRONTEND_URL=https://bookease.vercel.app
```

Redeploy backend.

---

## 🌐 Step 4: Add Custom Domain (Optional)

### 4.1 Buy Domain
- Namecheap: ~$10/year
- GoDaddy: ~$12/year
- Google Domains: ~$12/year

### 4.2 Add to Vercel
1. In Vercel dashboard → Your project
2. Settings → Domains
3. Add your domain (e.g., `bookease.com`)
4. Follow DNS instructions

### 4.3 Add to Railway
1. In Railway → Backend service
2. Settings → Domains
3. Add custom domain (e.g., `api.bookease.com`)
4. Update DNS records

---

## 🛡️ Step 5: Add Cloudflare (Free Security)

### 5.1 Sign Up
1. Go to [cloudflare.com](https://cloudflare.com)
2. Sign up (free)

### 5.2 Add Site
1. Click "Add a Site"
2. Enter your domain
3. Select Free plan

### 5.3 Update Nameservers
Cloudflare will give you 2 nameservers:
```
nameserver1.cloudflare.com
nameserver2.cloudflare.com
```

Update these at your domain registrar.

### 5.4 Configure SSL
1. SSL/TLS → Overview
2. Set to "Full (strict)"
3. Enable "Always Use HTTPS"

### 5.5 Add DNS Records
```
Type: CNAME
Name: @
Target: bookease.vercel.app

Type: CNAME
Name: api
Target: bookease-backend.railway.app
```

---

## ✅ Step 6: Test Production

### 6.1 Test Frontend
Visit your URL: `https://bookease.vercel.app`
- [ ] Page loads
- [ ] Can register
- [ ] Can login
- [ ] Design looks good

### 6.2 Test Backend
```bash
curl https://bookease-backend.railway.app/
```
Should return: "BookEase API running ✅"

### 6.3 Test Full Flow
1. Register new user
2. Login
3. Search buses
4. Book a ticket
5. Check email for confirmation

---

## 🎉 You're Live!

Your app is now deployed at:
- **Frontend:** https://bookease.vercel.app
- **Backend:** https://bookease-backend.railway.app

---

## 📊 Monitoring

### Vercel Dashboard
- View deployments
- Check analytics
- Monitor errors

### Railway Dashboard
- View logs
- Monitor resources
- Check database

### Cloudflare Dashboard
- Security analytics
- Traffic stats
- Threat monitoring

---

## 🔧 Troubleshooting

### Frontend shows "Failed to fetch"
**Fix:** Update `REACT_APP_API_URL` in Vercel environment variables

### Backend crashes
**Fix:** Check Railway logs for errors

### Emails not sending
**Fix:** Verify worker is running in Railway

### CORS errors
**Fix:** Update `FRONTEND_URL` in Railway backend variables

---

## 💰 Costs

### Free Tier Limits
- **Vercel:** 100GB bandwidth/month
- **Railway:** $5 free credit/month
- **Cloudflare:** Unlimited (free plan)

### When to Upgrade
- **Vercel Pro ($20/mo):** More bandwidth, better support
- **Railway ($5/mo):** After free credit runs out
- **Cloudflare Pro ($20/mo):** Advanced security features

---

## 🚀 Next Steps After Deployment

1. **Share your app** with friends/family
2. **Collect feedback**
3. **Monitor usage** in dashboards
4. **Fix bugs** as they come up
5. **Add features** based on feedback
6. **Market your app** on social media

---

## 📞 Support

### If Deployment Fails

**Vercel Issues:**
- Check build logs in Vercel dashboard
- Verify all dependencies in `package.json`

**Railway Issues:**
- Check deployment logs
- Verify environment variables
- Check MongoDB/Redis connections

**Need Help?**
- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Railway Docs: [docs.railway.app](https://docs.railway.app)
- Cloudflare Docs: [developers.cloudflare.com](https://developers.cloudflare.com)

---

## ✅ Deployment Checklist

Before going live:
- [ ] Test locally first
- [ ] Backend deployed to Railway
- [ ] Worker deployed to Railway
- [ ] MongoDB connected
- [ ] Redis connected
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set
- [ ] CORS configured
- [ ] Domain added (optional)
- [ ] Cloudflare configured (optional)
- [ ] SSL enabled
- [ ] Full flow tested
- [ ] Email sending works

---

**Ready to deploy? Let's do it!** 🚀

Start with Step 2 (Railway) and work your way through!

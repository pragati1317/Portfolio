# 🚀 Deploy Portfolio to Netlify

## Step-by-Step Guide

### **1. Create Netlify Account**
- Go to [netlify.com](https://netlify.com)
- Click "Sign up"
- Choose "Sign up with GitHub"
- Authorize Netlify to access your GitHub account

### **2. Connect Your GitHub Repository**
- After login, click **"Add new site"** → **"Import an existing project"**
- Choose GitHub
- Select your portfolio repository (`Portfolio`)

### **3. Configure Build Settings**
Netlify will auto-detect, but verify these settings:
- **Build command:** `npm run build`
- **Publish directory:** `build`
- **Node version:** `14` or higher (it will suggest)

### **4. Enable Form Handling**
✅ Your form is already configured! Just deploy and it will work automatically.

When someone submits the contact form:
- **Email notifications** will be sent to your Netlify account
- You can also integrate with **Slack, Discord, or email** in Netlify settings

### **5. Deploy**
- Click **"Deploy"**
- Wait 1-2 minutes for build to complete
- You'll get a URL like: `https://your-portfolio-name.netlify.app`

---

## **After Deployment**

### **A. Enable Form Notifications**
1. Go to your Netlify site dashboard
2. Go to **Settings** → **Forms**
3. Set up **Email notifications** → Add your email
4. (Optional) Add **Slack/Discord webhooks** for instant notifications

### **B. Add Custom Domain** (Optional)
1. In Netlify dashboard → **Settings** → **Domain management**
2. Add your custom domain (like `pragati.dev`)
3. Follow the DNS setup instructions

### **C. Test Contact Form**
1. Visit your live site
2. Fill out the contact form and submit
3. Check Netlify forms dashboard for submission
4. Check your email for notification

---

## **Advantages After Deploying to Netlify**

✅ Contact form works automatically
✅ Free SSL certificate (HTTPS)
✅ Fast CDN (global delivery)
✅ Easy deployments (push to GitHub = auto-deploy)
✅ Free form submissions (up to 100/month)
✅ Environment variables support
✅ Form spam filtering

---

## **Quick Commands** (from your project folder)

```bash
# Install dependencies (if not already done)
npm install

# Test locally
npm start

# Build for production
npm run build

# The 'build' folder is what Netlify will deploy
```

---

## **Questions?**

After you deploy, you can:
- Check form submissions in Netlify dashboard
- Update site by pushing changes to GitHub (automatic redeploy)
- Custom email notifications for each submission

**Let me know once you deploy! 🎉**

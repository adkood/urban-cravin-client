# 🚀 Quick Deploy Guide - Urban Cravin

## Option 1: One-Click Deploy (Easiest)

1. **Run the deployment script:**
   ```bash
   cd /home/abhishek-sharma/Downloads/urban-cravin-client
   ./deploy.sh
   ```

2. **Follow the prompts:**
   - Login to Vercel when prompted
   - Choose your account/team
   - Project name: `urban-cravin`
   - Deploy to production: `Yes`

## Option 2: Manual Deploy

1. **Install and login to Vercel:**
   ```bash
   cd /home/abhishek-sharma/Downloads/urban-cravin-client
   npm install vercel --save-dev
   npx vercel login
   ```

2. **Build and deploy:**
   ```bash
   npm run build
   npx vercel --prod
   ```

## Option 3: GitHub + Vercel Dashboard

1. **Create GitHub repository:**
   ```bash
   git init
   git add .
   git commit -m "Urban Cravin t-shirt website"
   git remote add origin https://github.com/yourusername/urban-cravin.git
   git push -u origin main
   ```

2. **Deploy via Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repo
   - Click "Deploy"

## What You'll Get

✅ **Live Website**: `https://your-project-name.vercel.app`
✅ **Custom Domain**: Add your own domain later
✅ **HTTPS**: Automatic SSL certificate
✅ **Global CDN**: Fast loading worldwide
✅ **Auto Deploy**: Updates automatically on git push

## Your Website Features

🎬 **Hero Section**: Rotating video backgrounds
🛍️ **Product Showcase**: Real t-shirt images
⭐ **Customer Reviews**: With profile photos
📱 **Mobile Responsive**: Works on all devices
⚡ **Fast Loading**: Optimized for performance
🎨 **Beautiful Design**: Professional animations

## After Deployment

1. **Share your URL** with friends and customers
2. **Add custom domain** in Vercel dashboard
3. **Monitor performance** with built-in analytics
4. **Update content** by pushing to GitHub

---

**Ready to deploy? Run:**
```bash
./deploy.sh
```

Your Urban Cravin t-shirt website will be live in minutes! 🎉

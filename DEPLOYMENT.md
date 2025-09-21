# Deployment Guide - Urban Cravin

This guide will help you deploy your Urban Cravin t-shirt website to Vercel.

## Prerequisites

- Node.js 18+ installed
- Git repository set up
- Vercel account (free)

## Deployment Options

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project directory**
   ```bash
   cd /home/abhishek-sharma/Downloads/urban-cravin-client
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? **Yes**
   - Which scope? Choose your account
   - Link to existing project? **No**
   - Project name: `urban-cravin` (or your preferred name)
   - Directory: `./` (current directory)
   - Override settings? **No**

### Option 2: Deploy via Vercel Dashboard

1. **Push to GitHub**
   ```bash
   # Initialize git if not already done
   git init
   git add .
   git commit -m "Initial commit"
   
   # Create repository on GitHub and push
   git remote add origin https://github.com/yourusername/urban-cravin.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure build settings (should auto-detect)
   - Click "Deploy"

## Build Configuration

### Vercel Settings
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### Environment Variables
Currently no environment variables are required, but you can add them in Vercel dashboard if needed later.

## Pre-Deployment Checklist

### ✅ Local Testing
```bash
# Install dependencies
npm install

# Test build
npm run build

# Test preview
npm run preview
```

### ✅ Code Quality
```bash
# Run linting
npm run lint

# Fix any issues
npm run lint -- --fix
```

### ✅ File Structure
Ensure these files exist:
- `vercel.json` ✅
- `package.json` ✅
- `vite.config.js` ✅
- `index.html` ✅
- `src/` directory ✅

## Post-Deployment

### Custom Domain (Optional)
1. Go to your Vercel project dashboard
2. Click "Domains"
3. Add your custom domain
4. Update DNS settings as instructed

### Performance Monitoring
- Vercel provides built-in analytics
- Check Core Web Vitals in dashboard
- Monitor build logs for any issues

## Troubleshooting

### Common Issues

1. **Build Fails**
   ```bash
   # Check Node.js version
   node --version  # Should be 18+
   
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **Images Not Loading**
   - Check image URLs in `src/constants/data.js`
   - Ensure Unsplash URLs are accessible
   - Test with different browsers

3. **Videos Not Playing**
   - Check video URLs in `HERO_VIDEOS`
   - Ensure Vimeo/Pexels URLs are working
   - Fallback images should display if videos fail

### Build Logs
Check Vercel build logs for specific errors:
- Go to project dashboard
- Click "Functions" tab
- View build logs

## Performance Optimization

### Already Implemented
- ✅ Lazy loading for images
- ✅ Optimized image URLs with sizing
- ✅ Video fallbacks
- ✅ Code splitting with Vite
- ✅ Tree shaking
- ✅ Minification

### Additional Optimizations
- Enable Vercel's Edge Functions if needed
- Use Vercel's Image Optimization API
- Implement service workers for caching

## Security

### Headers Configured
- ✅ X-Content-Type-Options
- ✅ X-Frame-Options
- ✅ X-XSS-Protection
- ✅ Cache-Control for static assets

## Monitoring

### Analytics
- Vercel Analytics (free tier available)
- Google Analytics (can be added later)
- Core Web Vitals monitoring

### Error Tracking
- Vercel provides error logs
- Consider adding Sentry for detailed error tracking

## Updates and Maintenance

### Deploying Updates
```bash
# Make changes to your code
git add .
git commit -m "Update description"
git push origin main

# Vercel will automatically redeploy
```

### Rollbacks
- Vercel keeps deployment history
- Easy rollback from dashboard
- Preview deployments for testing

## Cost

### Vercel Free Tier Includes
- ✅ 100GB bandwidth/month
- ✅ Unlimited static sites
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Custom domains
- ✅ Preview deployments

### Paid Features (if needed later)
- Team collaboration
- More bandwidth
- Advanced analytics
- Priority support

## Support

### Resources
- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)

### Community
- Vercel Discord
- GitHub Issues
- Stack Overflow

---

## Quick Deploy Command

```bash
# One-liner to deploy
cd /home/abhishek-sharma/Downloads/urban-cravin-client && npm install && npm run build && vercel --prod
```

Your Urban Cravin website will be live at `https://your-project-name.vercel.app` after deployment!

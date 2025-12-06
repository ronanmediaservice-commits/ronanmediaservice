# Production Deployment Guide

## ✅ Pre-Deployment Checklist

Your project is **READY FOR PRODUCTION**! Build completed successfully with no errors.

### Build Status
```
✓ Compiled successfully in 38.1s
✓ TypeScript check passed
✓ Static pages generated (10/10)
✓ All routes optimized
```

---

## 🚀 Deployment to Vercel (Recommended)

### Option 1: Deploy via Vercel CLI (Fastest)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard

1. **Push your code to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Ready for production deployment"
   git push origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Environment Variables** in Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add the following variables:

---

## 🔐 Required Environment Variables for Vercel

Add these in your Vercel project settings:

```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=3734mwt4
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-12-06

# Sanity API Token (for write operations - contact form, etc.)
SANITY_API_TOKEN=<your_sanity_api_token>
```

### How to Add Environment Variables in Vercel:

1. Go to your project in Vercel Dashboard
2. Click **Settings** → **Environment Variables**
3. Add each variable:
   - **Key**: Variable name (e.g., `NEXT_PUBLIC_SANITY_PROJECT_ID`)
   - **Value**: Variable value (e.g., `3734mwt4`)
   - **Environment**: Select `Production`, `Preview`, and `Development`
4. Click **Save**

---

## 📋 Project Configuration

### Current Setup ✅

- **Framework**: Next.js 16.0.7 (Turbopack)
- **Node Version**: 20.x (recommended)
- **Package Manager**: npm
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### Routes Generated:

| Route | Type | Revalidate | Description |
|-------|------|------------|-------------|
| `/` | Static | 1m | Homepage |
| `/about` | Static | - | About page |
| `/privacy-policy` | Static | - | Privacy policy |
| `/terms` | Static | - | Terms page |
| `/services/[slug]` | Dynamic | - | Service pages |
| `/studio/[[...tool]]` | Static | - | Sanity Studio |
| `/api/contact` | API | - | Contact form API |
| `/sitemap.xml` | Static | - | SEO sitemap |
| `/robots.txt` | Static | - | SEO robots |

---

## 🔧 Vercel Configuration

Your `vercel.json` is already configured:

```json
{
  "framework": "nextjs"
}
```

### Optional: Enhanced Vercel Configuration

If you want to add custom headers, redirects, or rewrites, update `vercel.json`:

```json
{
  "framework": "nextjs",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## 🌐 Custom Domain Setup

### After Deployment:

1. **Get your Vercel URL**: `your-project.vercel.app`
2. **Add Custom Domain**:
   - Go to Project Settings → Domains
   - Add your domain (e.g., `mediia.com`)
   - Follow DNS configuration instructions

### DNS Configuration:

**For Apex Domain (mediia.com):**
- Type: `A`
- Name: `@`
- Value: `76.76.21.21`

**For Subdomain (www.mediia.com):**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com`

---

## 🔍 Post-Deployment Verification

### 1. Test Your Deployment:

```bash
# Check if site is live
curl -I https://your-project.vercel.app

# Test API endpoints
curl https://your-project.vercel.app/api/contact
```

### 2. Verify Sanity Integration:

- Visit `/studio` to access Sanity Studio
- Test content loading on homepage
- Submit a test contact form

### 3. Check Performance:

- Run Lighthouse audit in Chrome DevTools
- Test on mobile devices
- Verify all images load correctly

---

## 📊 Monitoring & Analytics

### Vercel Analytics (Built-in):

1. Go to your project in Vercel Dashboard
2. Click **Analytics** tab
3. View real-time performance metrics

### Optional: Add Google Analytics

Add to `src/app/layout.tsx`:

```typescript
import Script from 'next/script'

// In your layout component
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

---

## 🐛 Troubleshooting

### Build Fails on Vercel:

1. **Check Node Version**: Ensure Vercel uses Node 20.x
   - Add to `package.json`:
     ```json
     "engines": {
       "node": ">=20.0.0"
     }
     ```

2. **Environment Variables Missing**:
   - Verify all `NEXT_PUBLIC_*` variables are set
   - Redeploy after adding variables

3. **TypeScript Errors**:
   - Run `npm run build` locally first
   - Fix any type errors before deploying

### Sanity Content Not Loading:

1. **Check API Token**: Verify `SANITY_API_TOKEN` is set in Vercel
2. **CORS Settings**: Add your Vercel domain to Sanity CORS settings
   - Go to: https://sanity.io/manage/personal/project/3734mwt4/api
   - Add `https://your-domain.vercel.app` to allowed origins

### Images Not Loading:

1. **Verify Image Domains** in `next.config.ts`:
   ```typescript
   images: {
     remotePatterns: [
       { protocol: 'https', hostname: 'cdn.sanity.io' },
       { protocol: 'https', hostname: 'images.unsplash.com' },
     ]
   }
   ```

---

## 🔄 Continuous Deployment

### Automatic Deployments:

Vercel automatically deploys when you push to your repository:

- **Production**: Pushes to `main` branch
- **Preview**: Pushes to other branches or PRs

### Manual Deployment:

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

---

## 📝 Pre-Launch Checklist

- [ ] All environment variables added to Vercel
- [ ] Sanity API token configured
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active (auto by Vercel)
- [ ] Contact form tested and working
- [ ] All pages loading correctly
- [ ] Images optimized and loading
- [ ] Mobile responsiveness verified
- [ ] SEO meta tags in place
- [ ] Analytics configured
- [ ] 404 page working
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Robots.txt accessible at `/robots.txt`

---

## 🎉 You're Ready to Deploy!

Your project has been successfully built and is ready for production deployment.

### Quick Deploy Command:

```bash
vercel --prod
```

### Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Sanity Docs**: https://www.sanity.io/docs

---

**Last Build**: 2025-12-06
**Build Status**: ✅ Success
**Ready for Production**: ✅ Yes

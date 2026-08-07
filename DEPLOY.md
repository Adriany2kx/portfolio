# Deployment Handoff

## Pre-deploy Checklist

- [x] Build passes: `npm run build`
- [x] Focus-visible styles
- [x] Skip-to-content link
- [x] Mobile nav with 44px touch targets
- [x] Reduced-motion support
- [x] All pages render

---

## Deploy to Vercel

```bash
# 1. Navigate to project
cd "C:/Users/adria/OneDrive/Desktop/Projects/portfolio"

# 2. Deploy (first time - will prompt for login + setup)
npx vercel

# 3. Answer prompts:
#    - Set up and deploy? → Y
#    - Which scope? → Your account
#    - Link to existing project? → N
#    - Project name? → portfolio (or custom)
#    - Directory? → ./
#    - Override settings? → N

# 4. Deploy to production
npx vercel --prod
```

---

## Custom Domain (Optional)

After first deploy:

```bash
npx vercel domains add yourdomain.com
```

Then add DNS records shown in Vercel dashboard.

---

## Environment

No env vars needed — static site only.

---

## Build Output

```
dist/
├── index.html
├── assets/
│   ├── index-*.js      (~119KB gzipped)
│   ├── index-*.css     (~5KB gzipped)
│   └── outfit-*.woff2  (fonts)
```

---

## Post-Deploy

1. Test all pages load
2. Test mobile nav
3. Test easter eggs:
   - Konami code (↑↑↓↓←→←→BA) → meme carousel
   - Type "roll" → barrel roll
   - Click nav header 7 times → secret message
   - Find hidden Rimuru links → /secret page
4. Clear sessionStorage to re-test intro sigil

---

## Redeployments

```bash
# Preview deploy
npx vercel

# Production deploy
npx vercel --prod
```

Or connect GitHub repo in Vercel dashboard for auto-deploys on push.

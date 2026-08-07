# Handoff

## What
Personal portfolio for Adrian Nnaobi. Static React site.

## Stack
React 19 + Vite + Tailwind 4 + Framer Motion + React Router

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Current State

### Done
- Routing: `/`, `/projects`, `/experience`, `/tools`, `/thoughts`, `/secret`
- Layout: Desktop sidebar nav + mobile bottom nav
- Page transitions (Framer Motion)
- Intro animation (skippable, sessionStorage remembers)
- Easter eggs: Konami code (meme carousel), barrel roll
- Minimal B&W design (pivoted from dark/fantasy theme)
- Reduced motion support
- Skip-to-content link

### Pages
| Page | Status |
|------|--------|
| Home | Built |
| Projects | Built (reads `src/data/projects.json`) |
| Experience | Built (reads `src/data/experience.json`) |
| Tools | Built (reads `src/data/tools.json`) |
| Thoughts | Placeholder |
| Secret | Easter egg destination |

### Not Done
- Real content in JSON files (currently placeholder/sample data)
- Thoughts/blog page (MDX or CMS - out of scope for MVP)
- Project detail pages (`/projects/:slug`)
- Hosting setup

## Hosting Plan
AWS Amplify recommended. Connect GitHub repo in Amplify Console for auto-deploy.

## Domain
Considering: `adrian-nnaobi.com` or `nnaobi.dev`

## Key Files
```
src/
├── App.tsx              # Router + intro logic
├── index.css            # Tailwind theme tokens
├── components/
│   ├── Nav.tsx          # Desktop sidebar
│   ├── MobileNav.tsx    # Bottom tabs
│   ├── Intro.tsx        # Skippable intro animation
│   └── PageTransition.tsx
├── pages/               # Route components
├── data/                # JSON content files
└── hooks/useEasterEggs.ts
```

## Design Decisions
- **B&W minimal** - pivoted from original dark/fantasy/summoning theme
- **Outfit font** - Inter was banned per design preferences
- **No WebGL** - performance concern, pure CSS/Framer animations only
- **Content in JSON** - no external deps, version-controlled

## Next Steps
1. Fill in real content in `src/data/*.json`
2. Set up AWS Amplify
3. Buy domain, configure DNS
4. Optional: add project detail pages

# Portfolio Plan

**Author:** Adrian
**Stack:** React 19 + Vite + Tailwind CSS
**Concept:** Clean, restrained base with a magic/fantasy surface carried by one signature element — the summoning ritual intro.

---

## Decisions Locked

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Intro skippable | Yes — skip button + sessionStorage auto-skip on return | Respects user time |
| Content source | JSON files in `/src/data/` | Simple, version-controlled, no external deps |
| Routing | React Router (SPA with client-side routes) | Standard for React, enables page transitions |
| Design direction | Minimal black & white | User pivot from dark/fantasy theme |

---

## Added Features (Scoped)

### Intro Screen
- **Type:** Minimal animation — name + subtle line/shape, then fade to site
- **Duration:** ~2 seconds
- **Skip:** Click anywhere or press any key
- **Return visit:** Auto-skip via sessionStorage

### Page Transitions
- **Type:** Subtle fade + slide (not distracting)
- **Duration:** 200-300ms
- **Reduced motion:** Instant switch

### Easter Eggs (4 total)
| Egg | Trigger | Effect |
|-----|---------|--------|
| Konami code | ↑↑↓↓←→←→BA | Secret message or visual |
| Click counter | Click nav logo 7 times | Reveal hidden message |
| Hidden link | Subtle element somewhere | Links to secret page |
| Barrel roll | Type "barrel roll" anywhere | Page does a 360° spin |

### Hints
- Subtle visual cues pointing to easter eggs (don't make them obvious)

---

## 1. Information Architecture

### Sitemap

```
/                   → Home
/projects           → Projects
/projects/:slug     → Project detail (optional phase 2)
/experience         → Experience
/tools              → Tools
/thoughts           → Thoughts
```

### What Lives on Each Page

| Page | Content |
|------|---------|
| **Home** | Summoning intro (first visit) → Hero (name, role, one-line pitch, primary CTA "View Projects") → Brief bio (2-3 sentences) → Stat counters (years coding, projects, technologies) → Recent projects preview (3 cards) |
| **Projects** | Section headline → Filterable project grid (cards with title, thumbnail, tech tags, short blurb) |
| **Experience** | Section headline → Vertical timeline (role, company, date range, blurb per entry) |
| **Tools** | Section headline → Categorized tool grid (Languages, Frameworks, Databases, DevOps, Design) with icons/logos |
| **Thoughts** | Section headline → Post list (title, date, excerpt) — can be placeholder "Coming soon" for MVP |

### Navigation Model

**Persistent left sidebar on desktop** (pattern #1 from synthesis):
- Logo/name at top
- Vertical nav: Home, Projects, Experience, Tools, Thoughts
- Active item highlighted with accent bar (cyan/violet)
- Social links + resume at bottom

**Mobile:** Collapses to fixed bottom nav or hamburger top-right.

---

## 2. Design System

### Color Tokens

Based on synthesis pattern #6 (dark base, 1-2 accents) and Railway reference (violet/gold on dark).

```
/* Base */
--bg-primary:       #0a0a0f      /* near-black, slight blue */
--bg-secondary:     #12121a      /* card/surface */
--bg-tertiary:      #1a1a24      /* hover states */

/* Text */
--text-primary:     #f0f0f5      /* high contrast white */
--text-secondary:   #a0a0b0      /* muted */
--text-tertiary:    #606070      /* subtle */

/* Accents */
--accent-cyan:      #00d4ff      /* primary interactive */
--accent-violet:    #8b5cf6      /* secondary, ritual glow */
--accent-gold:      #fbbf24      /* rare emphasis, ritual sparks */

/* Semantic */
--border:           #2a2a36
--glow-cyan:        rgba(0, 212, 255, 0.3)
--glow-violet:      rgba(139, 92, 246, 0.4)
```

### Type Scale

Based on synthesis pattern #5 (typographic hierarchy carries the page).

| Token | Size | Weight | Use |
|-------|------|--------|-----|
| `display` | 4rem / 64px | 700 | Page headlines, hero name |
| `h1` | 2.5rem / 40px | 600 | Section titles |
| `h2` | 1.5rem / 24px | 600 | Card titles, timeline roles |
| `h3` | 1.125rem / 18px | 500 | Subheadings |
| `body` | 1rem / 16px | 400 | Paragraphs |
| `small` | 0.875rem / 14px | 400 | Tech tags, dates, captions |
| `mono` | 0.875rem / 14px | 400 | Code, ritual text |

**Font stack:**
- Display/headings: Inter (or system-ui fallback)
- Body: Inter
- Mono: JetBrains Mono (for ritual terminal text, code snippets)

### Spacing Scale

8px base unit:
```
--space-1:  0.25rem   /* 4px */
--space-2:  0.5rem    /* 8px */
--space-3:  0.75rem   /* 12px */
--space-4:  1rem      /* 16px */
--space-5:  1.5rem    /* 24px */
--space-6:  2rem      /* 32px */
--space-7:  3rem      /* 48px */
--space-8:  4rem      /* 64px */
--space-9:  6rem      /* 96px */
```

### The Signature Element: Summoning Ritual Intro

**Concept:** A terminal boot-sequence that "summons" the portfolio. Reframes a tech concept through a magic lens. Directly inspired by basement.studio (particle materialization), PouyaOS (boot sequence), and Warp (terminal aesthetic).

**States:**

1. **Boot** (0-2s): Black screen → monospace text types out:
   ```
   > INITIALIZING SUMMONING PROTOCOL...
   > CHANNELING ARCANE ENERGIES...
   > BINDING PORTFOLIO CONSTRUCT...
   ```

2. **Glyph/Particle phase** (2-4s): A simple CSS/canvas particle burst or glyph animation. Violet and gold particles converge to center.

3. **Reveal** (4-5s): Particles collapse → hero content fades in with a subtle glow.

4. **Complete:** Intro element unmounts, normal page visible.

**Triggers:**
- First visit: Plays automatically
- Return visit (sessionStorage `ritual_seen = true`): Skipped, hero loads immediately
- Skip button: Visible bottom-right, instantly completes animation

**Reduced-motion fallback:**
- `prefers-reduced-motion: reduce` → Skip animation entirely, show hero with a simple 0.3s opacity fade
- No particles, no typing effect, just the final state

**Performance budget:**
- No WebGL (too heavy per synthesis pattern #7 and basement.studio warning)
- CSS animations + lightweight `<canvas>` or pure CSS particles
- Target: <100ms to first paint, <16ms frame time during animation

---

## 3. Component Inventory

### Reusable Components

| Component | Used On | Notes |
|-----------|---------|-------|
| `Nav` | All pages | Persistent sidebar. Active state via React Router. |
| `MobileNav` | All pages (mobile) | Bottom tab bar or hamburger sheet |
| `StatCounter` | Home | Animated number counting up. Use CSS counter or lightweight JS. sawad reference. |
| `ProjectCard` | Home, Projects | Thumbnail, title, tech tags, blurb. Hover glow effect (Aceternity inspiration). |
| `TechTag` | ProjectCard, Tools | Small pill with icon + label. Grouped by category on Tools page. |
| `TimelineEntry` | Experience | Left date, right content (role, company, blurb). Dashed connector line. sawad reference. |
| `SectionHeadline` | All pages | Large display text, optional ghost/outline variant. |
| `ContactBlock` | Footer or dedicated section | Email, LinkedIn, GitHub, Resume links. Pattern #9. |
| `Button` | Various | Primary (cyan glow), secondary (ghost), and skip variant. |
| `RitualIntro` | Home (conditional) | The signature element. Self-unmounts after completion. |

### Aceternity / Magic UI Primitives to Consider

These match the stack (React + Tailwind + Motion):

| Effect | Use Case | Build vs Use |
|--------|----------|--------------|
| Glowing border | ProjectCard hover, Button | Use Aceternity `<GlowingEffect>` or build with CSS box-shadow |
| Text reveal | Hero headline | Consider Aceternity `<TextRevealCard>`, or simple CSS clip-path |
| Particle burst | Ritual intro | Build lightweight CSS/canvas version, avoid heavy lib |
| Spotlight cursor | Hero area | Optional v2. Brittany Chiang reference. Low priority. |

**Default:** Build simple versions first. Pull in Aceternity/Magic UI only if the simple version lacks polish.

---

## 4. Technical Architecture

### Folder Structure

```
portfolio/
├── public/
│   └── fonts/              # Self-hosted Inter, JetBrains Mono
├── src/
│   ├── assets/             # Images, icons
│   ├── components/
│   │   ├── layout/         # Nav, MobileNav, Footer
│   │   ├── ui/             # Button, TechTag, StatCounter, SectionHeadline
│   │   ├── cards/          # ProjectCard, TimelineEntry
│   │   └── ritual/         # RitualIntro, RitualText, RitualParticles
│   ├── data/
│   │   ├── projects.json
│   │   ├── experience.json
│   │   ├── tools.json
│   │   └── thoughts.json   # Placeholder
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Tools.tsx
│   │   └── Thoughts.tsx
│   ├── styles/
│   │   └── globals.css     # Tailwind imports + CSS custom properties
│   ├── lib/
│   │   └── utils.ts        # cn() classname helper
│   ├── App.tsx             # Router setup
│   └── main.tsx            # Entry
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
└── package.json
```

### Routing

React Router v6:
```tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/projects" element={<Projects />} />
  <Route path="/experience" element={<Experience />} />
  <Route path="/tools" element={<Tools />} />
  <Route path="/thoughts" element={<Thoughts />} />
</Routes>
```

Page transitions: Simple opacity/translate fade via CSS or Framer Motion's `<AnimatePresence>`. Keep it subtle (pattern #7).

### State

Minimal state needs:
- `sessionStorage` for `ritual_seen` flag
- React Router for route state
- No global state library needed (no Redux, no Zustand). Props and context if needed.

### Asset Strategy

- **Images:** WebP format, lazy-loaded, explicit width/height to prevent CLS
- **Fonts:** Self-hosted, `font-display: swap`, preload critical weights
- **Icons:** Inline SVG or a small icon set (Lucide React)

### Motion Strategy

| Element | Approach | Reduced-motion |
|---------|----------|----------------|
| Ritual intro | CSS keyframes + optional canvas | Skip entirely, fade in |
| Page transitions | CSS opacity/transform | Instant switch |
| Stat counters | CSS counter-increment or requestAnimationFrame | Show final number |
| Card hovers | CSS transition (transform, box-shadow) | Subtle or none |
| Scroll reveals | Intersection Observer + CSS | Elements visible immediately |

### Performance Budget

| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| JS bundle | < 100KB gzipped (excluding fonts) |
| Ritual animation | 60fps, no jank |

**WebGL/animation risk mitigation (from reference pack failures):**
- No Three.js, no heavy WebGL
- Test ritual on low-end device (throttled CPU in DevTools)
- If canvas particles cause jank, fall back to pure CSS

---

## 5. Accessibility Plan

### Contrast

- All text meets WCAG AA (4.5:1 for body, 3:1 for large text)
- Accent colors on dark: cyan #00d4ff on #0a0a0f = ~12:1 ✓
- Verify with WebAIM contrast checker during build

### Keyboard Navigation

- All interactive elements focusable in logical order
- Visible focus ring (cyan outline or glow)
- Skip-to-content link at top of page
- Nav items navigable with arrow keys (optional enhancement)

### Focus States

```css
:focus-visible {
  outline: 2px solid var(--accent-cyan);
  outline-offset: 2px;
}
```

### Motion

- Respect `prefers-reduced-motion` globally via `useReducedMotion()` hook
- Ritual intro: skipped entirely
- Page transitions: instant
- Hover effects: reduced or static

### Semantic Structure

- One `<h1>` per page (page title)
- Logical heading hierarchy (h1 → h2 → h3)
- Landmark regions: `<header>`, `<nav>`, `<main>`, `<footer>`
- `aria-current="page"` on active nav item
- `alt` text on all images
- `<time datetime="">` for dates

### Screen Reader Considerations

- Ritual intro: `aria-live="polite"` on text updates, or `aria-hidden` on decorative particles
- Skip button: clear label "Skip intro"
- Project cards: meaningful link text (not "Click here")

---

## 6. Work Breakdown

### Phase 0: Setup (Foundation)

| Task | Deps | Est |
|------|------|-----|
| 0.1 Init Vite + React + TS + Tailwind | — | — |
| 0.2 Configure Tailwind with design tokens (colors, spacing, type) | 0.1 | — |
| 0.3 Set up folder structure | 0.1 | — |
| 0.4 Add React Router, create empty page shells | 0.1 | — |
| 0.5 Self-host fonts (Inter, JetBrains Mono) | 0.1 | — |

### Phase 1: Layout Shell

| Task | Deps | Est |
|------|------|-----|
| 1.1 Build `Nav` component (desktop sidebar) | 0.4 | — |
| 1.2 Build `MobileNav` component | 1.1 | — |
| 1.3 Create root layout with Nav + main content area | 1.1 | — |
| 1.4 Add `ContactBlock` to nav footer | 1.1 | — |

### Phase 2: Core UI Components

| Task | Deps | Est |
|------|------|-----|
| 2.1 `Button` component (primary, secondary, ghost) | 0.2 | — |
| 2.2 `SectionHeadline` component | 0.2 | — |
| 2.3 `TechTag` component | 0.2 | — |
| 2.4 `ProjectCard` component | 2.3 | — |
| 2.5 `TimelineEntry` component | 0.2 | — |
| 2.6 `StatCounter` component | 0.2 | — |

### Phase 3: Content Pages

| Task | Deps | Est |
|------|------|-----|
| 3.1 Create JSON data files (projects, experience, tools) | — | — |
| 3.2 Build Home page (hero, bio, stats, recent projects) | 2.4, 2.6, 3.1 | — |
| 3.3 Build Projects page (grid of ProjectCards) | 2.4, 3.1 | — |
| 3.4 Build Experience page (timeline) | 2.5, 3.1 | — |
| 3.5 Build Tools page (categorized grid) | 2.3, 3.1 | — |
| 3.6 Build Thoughts page (placeholder or simple list) | 2.2 | — |

### Phase 4: Polish & Motion

| Task | Deps | Est |
|------|------|-----|
| 4.1 Add `useReducedMotion` hook | — | — |
| 4.2 Card hover effects (glow, lift) | 2.4, 4.1 | — |
| 4.3 Page transition animations | 1.3, 4.1 | — |
| 4.4 Scroll-reveal on sections | 4.1 | — |
| 4.5 Stat counter animation | 2.6, 4.1 | — |

### Phase 5: Summoning Ritual (Signature Element)

| Task | Deps | Est |
|------|------|-----|
| 5.1 Build `RitualText` (typing effect) | 4.1 | — |
| 5.2 Build `RitualParticles` (CSS or canvas) | 4.1 | — |
| 5.3 Build `RitualIntro` orchestrator (states, timing) | 5.1, 5.2 | — |
| 5.4 Implement skip button + sessionStorage logic | 5.3 | — |
| 5.5 Implement reduced-motion fallback | 5.3 | — |
| 5.6 Performance test on throttled CPU | 5.3 | — |

### Phase 6: Final Polish

| Task | Deps | Est |
|------|------|-----|
| 6.1 Accessibility audit (axe, keyboard test) | 3.* | — |
| 6.2 Lighthouse performance audit | 5.* | — |
| 6.3 Cross-browser test (Chrome, Firefox, Safari) | 5.* | — |
| 6.4 Mobile responsive QA | 5.* | — |
| 6.5 Final content pass (real project data, bio text) | 3.* | — |

### Sequencing Rationale

Content pages (Phase 3) ship before the ritual (Phase 5). If the ritual proves too complex or janky, the portfolio still works. The ritual is the frosting, not the cake.

---

## 7. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| **Ritual animation causes jank on low-end devices** | Medium | High | Budget 60fps. Test on throttled CPU. Canvas → CSS fallback. Reduced-motion kills it entirely. |
| **Scope creep on the ritual** | High | Medium | Timebox Phase 5. Define "done" as: typing text, simple particle burst, fade reveal. No WebGL, no complex shaders. |
| **Dark mode legibility issues** | Medium | Medium | Verify contrast during build. Test with colorblind simulation. Avoid low-contrast text over busy backgrounds (afamolie warning). |
| **Over-decorating the base** | Medium | Medium | One signature element rule. If tempted to add a second effect, cut the first one instead. |
| **Mobile nav UX** | Low | Medium | Test early (Phase 1). Bottom tab bar is safer than hamburger for 5 items. |
| **Font loading flash** | Low | Low | Self-host, `font-display: swap`, preload. |

---

## Out of Scope (Explicit)

- Blog CMS or MDX setup for Thoughts (placeholder is fine for MVP)
- Project detail pages (`/projects/:slug`) — can add in v2
- Dark/light theme toggle (dark only)
- Contact form backend (links to email/LinkedIn are sufficient)
- Analytics (add post-launch)
- i18n

---

## Traceability to References

| Plan Element | Reference Source |
|--------------|------------------|
| Persistent sidebar nav | Brittany Chiang, afamolie, sawad (synthesis #1) |
| One signature element | Rauno, Cassie, basement.studio (synthesis #3) |
| Stat counters | sawad |
| Timeline with dashed connector | sawad |
| Tech tags on cards | afamolie, Dribbble convention |
| Typographic hierarchy, ghost headings | sawad, Rauno (synthesis #5) |
| Dark + cyan/violet/gold palette | Railway, Lynn Fisher (synthesis #6) |
| Terminal boot aesthetic | Warp, PouyaOS, basement.studio |
| Reduced-motion path | Cassie, sawad stall (synthesis #7, #10) |
| Contact endpoint | afamolie, Brittany Chiang (synthesis #9) |

---

## Approval

This plan is complete. No code has been written.

**Ready to proceed?**

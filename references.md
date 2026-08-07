# Developer Portfolio Reference Pack

Prepared for Adrian. Concept: clean, restrained base with a magic/fantasy surface carried by one signature element (an animated "summoning ritual" intro that reframes a tech boot-sequence). Multi-page: Home, Projects, Experience, Tools, Thoughts. Stack: React + Vite + Tailwind.

Every reference below was rendered live in a browser and screenshotted on 2026-08-07. Screenshots are stored in three folders next to this file:

- `01_liked_sites/`
- `02_award_portfolios/`
- `03_fantasy_tech/`

Capture notes and attempts that failed are recorded honestly. Nothing here is invented.

---

## Group 1: Liked sites

### 1.1 Mike Olie (afamolie.com)
Source: https://afamolie.com/
Type: client-rendered Gatsby SPA.

Screenshots:

![Home](01_liked_sites/afamolie_home.jpg)
![Projects](01_liked_sites/afamolie_projects.jpg)
![Contact](01_liked_sites/afamolie_contact.jpg)

Background treatment (captured specifically):
- Base color is a deep navy blue, near-black at the top edge, opening into mid and lighter blues lower down.
- Texture is a soft volumetric cloud/fog, not discrete particles. Subtle film grain sits over it.
- It animates: the cloud forms are visibly different across the Home, Projects, and Contact captures, so the background is a slowly morphing fluid gradient rather than a static image. No hard geometry, no starfield, no visible glyphs.

Layout and structure:
- Fixed left-aligned identity block (name "Mike Olie", "Software Engineer") with a vertical nav (Home, Projects, Contact) that persists across all pages. Active item is tinted violet.
- Content is right-aligned. Home shows a short bio paragraph. Projects shows a detail panel (title, description, an italic "Technologies Used" tag row, an embedded video demo) plus a right-side vertical project switcher (Grolens, RCTVX, PTrain's BBQ, Sublime with Rome, Goodr). Contact shows a right-aligned link list (LinkedIn, Github, Email, Resume).

What it does well: persistent nav, one memorable animated background as the signature, project detail with stack tags and video.
One thing to avoid: body text sits directly over the busy animated background and loses contrast in places. Home also has a large empty right zone above the bio.

### 1.2 Sawad (sawad.framer.website)
Source: https://sawad.framer.website/
Type: Framer template site.

Screenshots:

![Hero and stat counters](01_liked_sites/sawad_hero_stats.jpg)
![Experience section and timeline](01_liked_sites/sawad_experience_timeline.jpg)

Section order observed (top to bottom):
1. Hero: a sticky profile card on the left (photo on orange, name "Aaabad Ahmed", flame icon, one-line tagline, social icons for Dribbble, Twitter, Instagram, YouTube) beside a large "SOFTWARE ENGINEER" headline where the second word is a dark ghost/outline. Subhead paragraph. Stat counters: +12 Years of Experience, +46 Projects Completed, +20 Worldwide Clients.
2. Skills cards: an orange card ("Dynamic Animation, Motion Design") and a lime-green card ("Framer, Figma, WordPress, ReactJS").
3. Recent projects: a vertical list with thumbnails (Damas, Majd).
4. Experience: a "12 YEARS OF EXPERIENCE" ghost-outline headline, then a timeline of roles (PixelForge Studios, BlueWave Innovators) with a short blurb and a date range each.
5. Contact form: not captured. See attempts note below.

Spacing rhythm: charcoal base (~#1a1a1a), one flame-orange accent plus a lime green, bold rounded sans display type, a dashed orange connector line motif, and a left profile card that stays sticky while the right column scrolls.

What it does well: sticky profile anchor, animated stat counters, clear skills-then-projects-then-experience order, confident type scale.
One thing to avoid: the "Made in Framer / Use Template" badges, and the heavy scroll-reveal animations that made the page stall the renderer during capture. That is a real performance signal.

---

## Group 2: Award-winning / notable portfolios and sources

### 2.1 Brittany Chiang
Source: https://brittanychiang.com/

![Brittany Chiang](02_award_portfolios/01_brittany_chiang.jpg)

- Two-column layout: a sticky left panel (name, role, one-line pitch, and an ABOUT / EXPERIENCE / PROJECTS nav with an animated active bar) beside a scrolling right content column.
- Dark navy base, teal accent, a cursor-follow radial spotlight as the one decorative device, strong contrast, semantic and accessible.
- Widely copied for good reason: the structure reads instantly.
Avoid: everything lives on one long page, so projects sit far below the fold; the spotlight is purely decorative.

### 2.2 Rauno Freiberg
Source: https://rauno.me/

![Rauno Freiberg](02_award_portfolios/02_rauno_freiberg.jpg)

- Editorial minimalism, large grotesk type, a single bold yellow cursor-follow circle as the one signature element, and a horizontal card carousel.
- Monochrome base plus one accent. This is the "restrained base, one signature element" model the concept is aiming for.
Avoid: minimalism this extreme under-communicates for someone who still needs to prove range.

### 2.3 Lynn Fisher (v. XIX)
Source: https://lynnandtonic.com/

![Lynn Fisher](02_award_portfolios/03_lynn_fisher.jpg)

- Dark, occult-serif aesthetic: black starry background, blood-red decorative serif display type, and a table-of-contents nav using roman numerals with dot leaders (ABOUT .. I, WORK .. II, THOUGHTS .. III, ARCHIVE .. IV, RSS .. V, GIFS .. VI). A "v. XIX" version marker and a moon glyph sit at the bottom.
- The closest live example to the magic/fantasy surface: mystical without being childish, and the TOC-with-roman-numerals nav is a directly reusable idea for the Thoughts/Archive pages.
Avoid: the stylized display face hurts legibility at small sizes and the vibe can read more "arcane zine" than "software engineer" if pushed too far.

### 2.4 Adham Dannaway
Source: https://www.adhamdannaway.com/

![Adham Dannaway](02_award_portfolios/04_adham_dannaway.jpg)

- Iconic split-face hero (illustrated designer half, photographed developer half) as a single concept device. Persistent top nav (about, learn, portfolio, blog, contact) plus social icons. Clean white base with a faint code overlay.
Avoid: a one-gimmick hero dates quickly, and the light theme is far from the intended dark concept.

### 2.5 Olaolu Olawuyi
Source: https://olaolu.dev/

![Olaolu](02_award_portfolios/05_olaolu.jpg)

- Light lavender base, minimal, wordmark logo plus hamburger, a large intro headline with a violet accent on the key phrase, generous whitespace, and a "Contact me" link with an arrow.
- Good model for a calm base carried by a single accent color and reading rhythm.
Avoid: hamburger-only navigation hides the site structure on desktop, where there is room to show it.

### 2.6 Lee Robinson
Source: https://leerob.com/

![Lee Robinson](02_award_portfolios/06_lee_robinson.jpg)

- Radical minimalism: dark base, serif body text, a single right-offset column, inline text links, and a curated list of writing. Almost no chrome.
- Demonstrates a content-first Thoughts/Home page that needs no imagery.
Avoid: with no visuals at all, the whole thing rests on the quality of the writing and links.

### 2.7 recent.design (formerly godly.website)
Source: https://godly.website/ (redirects to https://recent.design/)

![recent.design gallery](02_award_portfolios/07_recent_design_gallery.jpg)

- A daily curation gallery (this is a source, not a template). Left Browse nav (Design, Websites, OG Images, App Screenshots, App Icons, Tools, Skills, Jobs), category chips (Web, Interface, Branding, Product, Typography, Motion, Illustration, 3D, Editorial, Print, Packaging), and a masonry grid.
- Use it as an ongoing feed for layout and interaction ideas.

### 2.8 Awwwards - Portfolio websites
Source: https://www.awwwards.com/websites/portfolio/

![Awwwards portfolio gallery](02_award_portfolios/08_awwwards_portfolio_gallery.jpg)

- Source gallery with a full filter bar (Awards, Category, Tag, Technology, Country, Font, Color) over a grid of currently featured portfolios. Visible on capture: goodgrowth, Pouya Shahri ("PouyaOS"), Michael Tsirakis, Pamidor, a keyboard-themed dark portfolio.
- Note "PouyaOS": a web-based operating-system portfolio with a boot/terminal aesthetic. It is a direct precedent for the "reframe a tech boot-sequence" idea.
Avoid: most Awwwards entries are agency or WebGL showpieces that are heavier than a first portfolio should attempt.

### 2.9 Dribbble - Developer portfolio search
Source: https://dribbble.com/search/developer-portfolio

![Dribbble developer portfolio search](02_award_portfolios/09_dribbble_developer_portfolio.jpg)

- Source board showing the common convention set: dark hero, a "Hi, I'm X / role" line, left or top nav, a contact CTA, a stat row, and project cards (shots by soni kumari, District 22 Agency, Aisaa, six2eight).
Avoid: Dribbble shots are static concepts, not built or responsive pages. Use for direction, not pixel copying.

### 2.10 Emil Kowalski
Source: https://emilkowal.ski/

![Emil Kowalski](02_award_portfolios/10_emil_kowalski.jpg)

- Ultra-minimal light theme, a single centered column, name and role, and "Today" / "Projects" sections in plain type with heavy whitespace. The design-engineer archetype.
Avoid: sparse to the point that it needs strong writing to hold attention.

### 2.11 Cassie Evans
Source: https://www.cassie.codes/

![Cassie Evans](02_award_portfolios/11_cassie_evans.jpg)

- A generative fluid/smoke WebGL background (black with white and orange plumes) behind a monospace, terminal-style modal and type. A top-tier motion and interaction reference.
- Note: the site is now a farewell/archived page, but the animated background and terminal UI remain worth studying.
Avoid: it is archived content, and the WebGL background is GPU-heavy, which is exactly where a reduced-motion fallback matters.

---

## Group 3: Fantasy-tech surface theme

### 3.1 Linear
Source: https://linear.app/

![Linear dark UI](03_fantasy_tech/01_linear_dark_ui.jpg)

- Near-black premium dark UI, a transparent top nav, high-contrast white type, and a layered product-UI mock with real depth. Restrained accents.
- Reference for the dark base and typographic hierarchy the concept should sit on.
Avoid: the above-the-fold is mostly monochrome, and this level of polish is expensive to match.

### 3.2 Aceternity UI
Source: https://ui.aceternity.com/

![Aceternity UI effects](03_fantasy_tech/02_aceternity_ui_effects.jpg)

- A dark React + Tailwind + Motion component library whose tab bar names the exact effects the surface wants: Glowing Effect, Glare Card, Canvas Card, Text Reveal Card, Parallax Blocks, Bento Grids, Keyboard.
- Matches the intended stack, so these are usable as building blocks, not just inspiration.
Avoid: applying too many flashy effects at once hurts performance and pulls focus from the work.

### 3.3 Warp
Source: https://www.warp.dev/

![Warp terminal and ASCII texture](03_fantasy_tech/03_warp_terminal_ascii.jpg)

- A monospace / terminal developer aesthetic: a violet ASCII-noise texture band, monospace button labels, and an ASCII marquee footer.
- Reference for terminal and boot-sequence type treatment and for an ASCII texture layer.
Avoid: the current hero is light, and ASCII texture behind text gets noisy quickly.

### 3.4 Railway
Source: https://railway.com/

![Railway starry dark](03_fantasy_tech/04_railway_starry_dark.jpg)

- A dark, illustrated night-sky background (deep navy and teal with warm gold and amber clouds), a serif display headline, a violet primary button, and a dark dashboard mock with a violet dot accent.
- The closest live match to a night-sky / magic surface that still uses violet and gold on dark. Strong palette reference for the concept.
Avoid: an illustrated sky is a heavy brand commitment and has to be tuned so it does not fight the foreground UI.

### 3.5 Magic UI
Source: https://magicui.design/

![Magic UI effects](03_fantasy_tech/05_magicui_effects.jpg)

- An open-source animated component and effects library (React, Tailwind, Motion; shadcn companion). The hero banner promotes "Glyph Matrix" and "150+ animated components and effects", with a gradient-glow CTA.
- Source for particles, meteors, animated beams, and glyph effects that map onto the summoning/boot idea.
Avoid: the hero is light, and effect overuse produces jank.

### 3.6 basement.studio
Source: https://basement.studio/

![basement.studio wireframe](03_fantasy_tech/06_basement_studio_wireframe.jpg)

- A pure-black WebGL wireframe architectural scene with a pixel-dissolve particle materialization, the wordmark rendered onto a 3D surface, a red accent nav item, and a HUMAN / MACHINE toggle.
- The strongest "summoning / materialization" and boot precedent in the set: things assemble out of particles and wireframe.
Avoid: a full-WebGL surface is heavy and hard to make accessible and mobile-friendly. It is overkill for content pages and should be reserved for the intro.

---

## Attempts that were partial or failed (recorded for honesty)

- sawad.framer.website contact form: not captured. The Framer page's main thread stalled after the experience/timeline section and stopped responding to scroll and screenshot commands.
- joshwcomeau.com: attempted, not captured. The animation-heavy page stalled the renderer before a screenshot could be taken. Skipped in favor of references that rendered reliably.
- vercel.com: opened a logged-in account dashboard rather than the public marketing page, so it was not used as a reference (personal account content, not a design sample).
- CodePen search pages (magic circle, etc.): attempted as theme sources but the grids of live animated pen previews stalled the renderer. Replaced with the dark product and component-library references above, which are more directly useful anyway.

---

## Closing synthesis: recurring UX patterns across the best references

1. Persistent, low-chrome navigation. A sticky left sidebar (Brittany Chiang, sawad) or a fixed top bar (Adham Dannaway, Linear, Warp, Railway) that stays in place and usually marks the active section. Nav never makes the visitor hunt.

2. Identity, role, and one CTA above the fold. Name, a one-line role, a short value proposition, and a single primary action are visible immediately (Brittany Chiang, Olaolu, sawad, Lee Robinson). One CTA, not three.

3. One signature interactive element over a restrained base. This is the concept's own thesis, confirmed by the field: Rauno's yellow circle, Brittany's spotlight, Cassie's fluid background, basement's wireframe. The base stays calm and one element carries the personality. For this project that element is the summoning-ritual intro.

4. Scannable project and experience cards with tech tags. Repeatable cards of title, short blurb, stack tags, and optional media (afamolie's project panel, sawad's timeline, the Dribbble convention set). Skimmable at a glance.

5. Typographic hierarchy carries the page, not decoration. Oversized display headlines against muted body text, including ghost or outline headings (sawad, Rauno), create rhythm without needing imagery.

6. Dark base with one or two accents. Near-black or deep-navy grounds with a single or dual accent (teal, violet, gold, orange) and high contrast for legibility (Brittany Chiang, Linear, Railway, Lynn Fisher). This maps cleanly onto a cyan/violet/gold-on-dark plan.

7. Motion used sparingly and with a fallback. Reveal-on-scroll, cursor-follow, and section transitions, kept subtle by the best sites. The pages that stalled during capture (sawad, Josh Comeau, Cassie's WebGL) are direct evidence that motion needs a performance budget and a prefers-reduced-motion path.

8. Generous whitespace and a single-column reading rhythm. Content-first spacing (Lee Robinson, Emil Kowalski, Olaolu) keeps long text and project writeups scannable, which matters for the Thoughts page.

9. A consistent contact and social endpoint. Every site resolves to a clear contact block or persistent social and resume links (afamolie's contact page, Brittany Chiang, Olaolu). The visitor always knows the next step.

10. Responsive intent and graceful degradation. Sticky columns collapse on mobile and heavy effects must degrade. The stalls encountered while capturing the most animated sites are a reminder to design the summoning intro with a lightweight and reduced-motion version from the start.

# Ooviya Manickam — Portfolio Website Design Spec
**Date:** 2026-07-05  
**Goal:** Personal portfolio for ETHGlobal hackathon application — showcases tech, projects, personality, and hackathon wins to selection reviewers.

---

## 1. Overview

A single-page portfolio with a cinematic dark aesthetic inspired by motionsites.ai. Scroll-driven experience: the hero grabs attention immediately, a sticky nav appears after scroll, then projects, stats, about, and contact flow in sequence. No photo in the hero — pure typography and data.

**Target audience:** ETHGlobal hackathon reviewers — builders who value shipping, personality, and breadth.

---

## 2. Tech Stack

- **React 19 + TypeScript**
- **Vite 6** with `@vitejs/plugin-react`
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **GSAP 3** + ScrollTrigger (scroll-driven animations)
- **Framer Motion 12** (`motion/react`) — entry animations, pill floats
- **Font:** Inter Tight (Google Fonts, weight 400/500/700/800) via `<link>`
- **Deployment:** Vercel

---

## 3. Design Tokens

| Token | Value |
|---|---|
| Background | `#080808` |
| Surface | `#111111` |
| Surface 2 | `#0d0d0d` |
| Border | `rgba(255,255,255,0.06)` |
| Text primary | `#ffffff` |
| Text secondary | `rgba(255,255,255,0.4)` |
| Text muted | `rgba(255,255,255,0.2)` |
| Label | `rgba(255,255,255,0.25)` — uppercase, letter-spacing 3px |
| Font | Inter Tight |
| Heading weight | 800 |
| Heading tracking | `-0.05em` to `-0.06em` |
| Nav backdrop | `rgba(8,8,8,0.85)` + `blur(16px)` |

---

## 4. Sections

### 4.1 Hero (100vh)

Full viewport, dark background, pure typography. No photo.

**Layout:**
- Top bar: `ooviya.dev` label left · nav links right (Projects, About, Contact) — fade in on load
- Center: label line ("Builder · Hacker · Pitcher") → huge name (`Ooviya / Manickam`, `font-size: clamp(72px, 14vw, 160px)`, weight 800, tracking -0.05em, line-height 0.87) → floating pill row
- Floating pills (Framer Motion staggered float): Web3 · Full Stack · 13 Hackathon Wins · $7k+ Prizes · Chennai → Bangalore
- Bottom: project ticker + footer row (scroll hint left, GitHub/LinkedIn/Email links right)

**Ticker:** Continuous horizontal scroll of all project names separated by `·`. Runs at 18s loop. Projects: WifiX402, IntelliChain, FOURPLAY, SHEFUNDED, DESICLAIM, AUTLIFE, ONLYFARMERS, B2C, CACTUS, VERDICT, MAGNUM, AUTPLAY, GEM, LUMINENT.

**Entry animations** (staggered, Framer Motion):
- Top bar: `opacity 0→1, y 20→0`, delay 0.1s
- Name: delay 0.3s
- Pills: delay 0.5s, stagger 0.08s each
- Ticker + footer: delay 0.5s

---

### 4.2 Sticky Nav (appears after hero exits viewport)

Triggered by GSAP ScrollTrigger when hero scrolls out. Slides down from top.

- `position: fixed`, `top: 0`, full width
- Background: `rgba(8,8,8,0.85)`, `backdrop-filter: blur(16px)`, bottom border `rgba(255,255,255,0.06)`
- Left: `OM` monogram logo (weight 700)
- Center: Projects · Achievements · About
- Right: "Get in Touch" pill button (border `rgba(255,255,255,0.2)`, glass bg)

---

### 4.3 Projects Section (black panel)

Background `#000`. Section label: "Featured Projects" with extending line.

**Scattered grid:** 4 columns desktop / 2 columns mobile. Each card `aspect-ratio: 2/3`. Cards placed at staggered vertical offsets (0px / 60px / 120px) to create the scattered prmpt-style layout. Cards scale from `scale(0)` to `scale(1)` as they enter the viewport (GSAP ScrollTrigger per card), scale back to 0 on exit.

**Featured projects (8 cards):**

| Project | Prize | Tags |
|---|---|---|
| WifiX402 | $500 · Monad Blitz | Web3 · Agentic |
| IntelliChain | ₹1,50,000 · INVENT | AI · Full Stack |
| FOURPLAY | $5,000 · Mantle Cook'03 | DeFi · Smart Contracts |
| SHEFUNDED | $1,000 · CreateHER Fest | ZK · ICP |
| DESICLAIM | $350 · DeFy'25 | ZK · Smart Contracts |
| AUTLIFE | ₹20,000 · Cambridge | Hardware · UX |
| VERDICT | $10k finalist · Reddit | Devvit · AI |
| B2C | ₹10,000 · Manipal | Biometrics · FinTech |

Each card: subtle color tint (indigo/green/red/amber variants), prize label, project name, one-line description, tag pill. Hover: `scale(1.03)`, z-index raise.

---

### 4.4 Stats Strip

4-column grid, separated by vertical dividers.

| Stat | Value |
|---|---|
| Hackathon wins | 13 |
| Prize money | $7k+ |
| Years building | 4 |
| Tech stacks | 8+ |

Numbers: `font-size: 52px`, weight 800, tracking -0.05em. Labels: 9px uppercase muted.

---

### 4.5 About Section

Two-column layout (50/50 desktop, stacked mobile).

**Left:**
- Heading: "Not just / a builder." (large, stacked)
- Two short paragraphs — voice from intro card: Chennai origins, Bangalore now, learning philosophy ("being a beginner is where growth happens")

**Right:** Interest rows with icon + label + category tag:
- ⛓ Web3 / Blockchain / ZK Proofs — Primary
- 🏸 Ball Badminton Champion · Throwball Gold — Sports
- 🎤 MC · Debate Finalist · SpeechAce — Eloquence
- 🍫 Home Baker — ran a brownie business — Side hustle
- 🏎 Best Female Team Player — GoKart Racing — Unexpected

---

### 4.6 Contact Outro

Centered, minimal.
- Small label: "Let's build something"
- CTA button: "Get in Touch →" (white pill, links to `mailto:ooviyamv2714@gmail.com`)
- Social row: GitHub · LinkedIn · Twitter — ghost pill buttons

---

## 5. Animations Summary

| Element | Animation | Library |
|---|---|---|
| Hero text blocks | Fade up on load, staggered | Framer Motion |
| Floating pills | Continuous float up/down, staggered offsets | Framer Motion |
| Ticker | Infinite horizontal scroll | CSS keyframes |
| Sticky nav | Slide down on scroll trigger | GSAP ScrollTrigger |
| Project cards | Scale 0→1 on enter, 1→0 on exit | GSAP ScrollTrigger (RAF per card) |
| Stats numbers | Count-up animation on enter | GSAP ScrollTrigger |
| About section | Fade up on enter | Framer Motion / GSAP |

---

## 6. Responsive Breakpoints

| Breakpoint | Behaviour |
|---|---|
| Mobile < 640px | 2-col project grid, stacked about, hero name ~72px |
| Tablet 640–1024px | 3-col project grid |
| Desktop ≥ 1024px | 4-col project grid, side-by-side about, hero name ~160px |

---

## 7. Project Structure

```
/Users/I578433/Desktop/Portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Hero.tsx          — hero section
│   │   ├── StickyNav.tsx     — nav that appears on scroll
│   │   ├── Projects.tsx      — scattered project grid
│   │   ├── ProjectCard.tsx   — individual card
│   │   ├── StatsStrip.tsx    — 4-stat row
│   │   ├── About.tsx         — about + interests
│   │   └── Outro.tsx         — contact section
│   ├── data/
│   │   ├── projects.ts       — all project data
│   │   └── interests.ts      — about section data
│   └── hooks/
│       └── useScrollTrigger.ts
└── public/
    └── ooviya.jpg            — photo (used in about section, not hero)
```

---

## 8. Data — All Projects

All 13+ hackathon projects stored in `src/data/projects.ts`:

```
WifiX402, IntelliChain, FOURPLAY, ONLYFARMERS, SHEFUNDED, DESICLAIM,
CACTUS, MAGNUM, IMPEL, B2C, MAZE, AUTLIFE, AUTPLAY, AUTCARE,
LEGAL LAND, FINWISE, LUMINENT, NAMMA WHISTLE, GEM, SMART GRID,
VERDICT, Seat Booking App, Cleanz UI/UX
```

Featured 8 shown in the scattered grid. Full list accessible via "View all" toggle or separate achievements section.

---

## 9. Deployment

- Vercel (auto-deploy from GitHub)
- Domain: `ooviya.dev` (or `ooviyam.vercel.app` initially)
- No backend required — static site

---

## 10. Out of Scope

- Blog / writing section
- Dark/light toggle
- Resume PDF download (can add later)
- Company/SAP details (intentionally excluded per user preference)

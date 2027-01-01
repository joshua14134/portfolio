# Portfolio — Customization Guide

Cloned from: https://github.com/joshua14134/portfolio.git
Owner: Joshua Colaco (Full-Stack Developer & AI Engineer, Goa)

## What this project is
A cinematic, dark-mode personal portfolio built with **React 19 + TypeScript + Vite + Tailwind CSS 4 + Motion (Framer Motion) + Express**.
It has a custom Node server (`server.ts`) that serves the site AND handles the contact form API (`/api/contact`).

## How to run it
```bash
cd portfolio
npm install
npm run dev      # starts on http://localhost:3000 (via tsx server.ts)
```
Production build:
```bash
npm run build    # vite build + esbuild server -> dist/
npm start        # node dist/server.cjs
```

## Project structure
```
portfolio/
├── index.html                  ← SEO / title / meta / favicon (CHANGE)
├── metadata.json               ← name + description (CHANGE)
├── package.json                ← name is "react-example" (CHANGE)
├── server.ts                   ← Express server + contact API + fake messages (CHANGE)
├── vite.config.ts              ← Vite + Tailwind + React plugins (leave alone)
└── src/
    ├── main.tsx                ← entry point (leave alone)
    ├── index.css               ← theme colors, fonts, animations (CHANGE colors here)
    ├── App.tsx                 ← hero, about, contact, footer — lots of hardcoded text (CHANGE)
    ├── types.ts                ← ★ MAIN DATA FILE — all your content lives here (CHANGE MOST)
    ├── assets/
    │   ├── images/profile/joshua_colaco_portrait.jpg   ← your photo (REPLACE)
    │   ├── images/projects/*.jpg (14 images)           ← project screenshots (REPLACE)
    │   ├── resume/Joshua_Colaco_Resume.pdf             ← your resume (REPLACE)
    │   └── videos/hero_background.mp4 (49 MB!)         ← hero background video (REPLACE / compress)
    └── components/
        ├── ModernNavbar.tsx          ← logo name + resume link (CHANGE)
        ├── NavigationDock.tsx        ← bottom dock nav (leave alone)
        ├── FocusSliceCarousel.tsx    ← projects carousel, driven by types.ts (leave alone)
        ├── ExperienceTimeline.tsx    ← driven by types.ts (leave alone)
        ├── TechTicker.tsx            ← scrolling tech marquee (CHANGE list)
        ├── VisualShowroom.tsx        ← ★ 6 hardcoded "artifacts" gallery (CHANGE)
        ├── PortfolioCustomizer.tsx   ← lets visitor upload own photo/video (CHANGE label)
        ├── ShaderBackground.tsx / AmbientBlob.tsx / CursorGlow.tsx / Preloader.tsx  ← effects (leave alone)
```

---

## ✅ MUST CHANGE (to make it yours)

### 1. `src/types.ts` — 80% of your content is here
`PORTFOLIO_DATA` object:
- `github`, `linkedin`, `email`, `phone`, `location`
- `aboutText`, `stats.projectsCount`, `stats.liveSitesCount`
- `education[]` — degree, period, institution, details
- `projects[]` — 8 projects: title, category, stack, image, description, live link, github link
- `experiences[]` — 5 entries: title, company, period, description, icon, type
- `skills[]` — 6 categories: Languages, Frontend, Backend, ML & Vision, Embedded, VR & Tools
- Image imports at the top of the file (lines 1–8) — point them to YOUR images

### 2. `src/App.tsx` — hardcoded text (NOT in types.ts)
Search for `JOSHUA` / `Joshua` in this file — you'll find:
- Hero big name: `{"JOSHUA COLACO".split(" ")}` (~line 624)
- Hero subtitle: "Full-Stack Developer | Software Engineer | Embedded Systems Enthusiast"
- Mobile menu: "EXPLORE JOSHUA"
- About quote + "THE MANIFESTO" paragraphs
- "Joshua's technical toolkit..." line in Tech Ecosystem section
- Footer: "JOSHUA COLACO" + copyright line
- Portrait alt text: "Portrait of Joshua Colaco"
- Import lines at top: portrait image + resume PDF filenames

### 3. `index.html`
- `<title>`, meta `description`, `author`, `keywords`
- Open Graph + Twitter tags
- `og:image` URL (`https://joshuacolaco.vercel.app/og-image.jpg`) → your domain
- Favicon SVG (the "M" logo) → your initial/logo

### 4. Assets — replace these files (keep same filenames OR update imports)
| File | What it is |
|---|---|
| `src/assets/images/profile/joshua_colaco_portrait.jpg` | Your photo (3.7 MB — compress it!) |
| `src/assets/images/projects/*.jpg` | 8 project images used in carousel + 6 in VisualShowroom |
| `src/assets/resume/Joshua_Colaco_Resume.pdf` | Your resume |
| `src/assets/videos/hero_background.mp4` | **49 MB** hero video — compress or replace, it slows load badly |

### 5. `src/components/ModernNavbar.tsx`
- Logo text "JOSHUA COLACO" (~line 62)
- Resume import path

### 6. `src/components/VisualShowroom.tsx`
- `ARTIFACTS` array (~line 36) — 6 fully hardcoded case studies (GuardianWalk, AI Chatbot, Redline Auth, etc.)
- Each has: title, category, tech, description, overview, highlights, role, timeline, architecture, benefits
- Either rewrite these for your projects or delete the `<VisualShowroom />` section from App.tsx

### 7. `src/components/TechTicker.tsx`
- `ROW_1_ITEMS` / `ROW_2_ITEMS` — the scrolling tech list (React 19, Next.js, YOLOv8, ESP32...)

### 8. `src/components/PortfolioCustomizer.tsx`
- Text "Customize Joshua's Portfolio Assets" (~line 435)

### 9. `server.ts`
- `messageHistory` — 3 FAKE testimonials (Dr. Maria Souza, Google Recruiter, IFB Plant Manager). Delete or replace with real ones.
- Contact form POSTs here, but messages are only stored in memory (lost on restart) and the form ultimately opens the visitor's mail app via `mailto:`. No real email is sent.

### 10. Small files
- `metadata.json` — name + description
- `package.json` — `"name": "react-example"` → your name

---

## 🎨 OPTIONAL / NICE TO HAVE
- **Colors:** `src/index.css` `@theme` block — `--color-primary-container: #dc143c` (crimson red), `--color-secondary: #ffb77b` (orange), `--color-tertiary: #973cef` (purple). Change these 3 to re-theme the whole site.
- **Fonts:** Syne (display), EB Garamond (serif), Geist + Geist Mono — change in `index.css` + `index.html` Google Fonts link.
- **Nav labels:** Home / Chronicles / Ecosystem / Connect — in `ModernNavbar.tsx` + `App.tsx` mobile menu.
- **Unused images:** `flowmetrics.jpg`, `quantum_saas.jpg`, `redline_auth.jpg`, `teampro.jpg`, `ai_chatbot.jpg`, `guardian_walk.jpg` are only used by VisualShowroom. `colaco_hut.jpg` etc. are used in types.ts. Delete unused ones to slim the repo.

## ⚠️ Things to know
1. **The 49 MB video** will make the site slow and may hit deployment limits (Vercel free = 100 MB total). Compress to <5 MB or use a short loop.
2. **Contact form doesn't actually send email** — it saves to server memory + opens `mailto:`. For real email, add Resend/Nodemailer/Formspree.
3. **No `.env` needed** — the Gemini capability in metadata.json isn't actually wired up in code.
4. **Deploy:** easiest is Vercel (frontend) — but the `/api/contact` needs the Express server, so either deploy the full Node app (Render/Railway/Fly.io) or move the API to Vercel Functions.

## Suggested order to personalize
1. Replace photo + resume + video
2. Edit `src/types.ts` (all data)
3. Edit `src/App.tsx` hardcoded name/text
4. Edit `index.html` + `ModernNavbar.tsx`
5. Edit `VisualShowroom.tsx` + `TechTicker.tsx`
6. Clean `server.ts` fake messages
7. Change colors in `index.css` if you want

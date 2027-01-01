# Joshua Colaco — Portfolio

Personal portfolio for **Joshua Greg Colaco** — Data Analyst, Full-Stack Developer & Embedded Systems engineer.

Cinematic dark-mode single-page site built with React 19, TypeScript, Vite, Tailwind CSS 4, Motion and a custom Express server.

---

## Quick start

```bash
npm install
npm run dev        # → http://localhost:3000
```

Production build:

```bash
npm run build      # vite build + esbuild server → dist/
npm start          # node dist/server.cjs
```

Requires **Node 18+**.

---

## Stack

| Layer | Tech |
|---|---|
| UI | React 19, TypeScript, Tailwind CSS 4, Motion (Framer Motion) |
| Icons | lucide-react |
| Build | Vite 6, esbuild |
| Server | Express 4 + `tsx` (dev), bundled to CommonJS (prod) |
| Fonts | Syne, EB Garamond, Geist, Geist Mono (Google Fonts) |

---

## Project structure

```
├── index.html                  SEO, meta tags, OG/Twitter, favicon, fonts
├── metadata.json               App name + description
├── server.ts                   Express server + /api/contact
├── vite.config.ts              Vite plugins, @ alias, allowed hosts
└── src/
    ├── App.tsx                 Page layout — hero, about, work, skills, contact, footer
    ├── types.ts                ★ ALL CONTENT LIVES HERE (PORTFOLIO_DATA)
    ├── index.css               Tailwind theme — colors, fonts, animations
    ├── assets/
    │   ├── images/profile/     Portrait
    │   ├── images/projects/    12 project images
    │   ├── resume/             Resume PDF
    │   └── videos/             Hero background video (1.1 MB)
    └── components/
        ├── ModernNavbar.tsx        Top floating navbar
        ├── NavigationDock.tsx      Bottom dock
        ├── FocusSliceCarousel.tsx  Selected Work carousel
        ├── ExperienceTimeline.tsx  Experience timeline
        ├── TechTicker.tsx          Scrolling tech marquee
        ├── VisualShowroom.tsx      Case-study gallery
        ├── PortfolioCustomizer.tsx Visitor media uploader (IndexedDB)
        └── Shader/Ambient/Cursor/Preloader — visual effects
```

---

## Editing content

**Almost everything is in `src/types.ts` → `PORTFOLIO_DATA`:**

- `aboutText`, `stats`
- `github`, `linkedin`, `email`, `phone`, `location`
- `education[]` — 3 entries
- `projects[]` — 12 entries (title, category, stack, image, description, live link, github link)
- `experiences[]` — 7 entries
- `skills[]` — 8 groups

**Hardcoded outside `types.ts`** (search for your name):

| What | Where |
|---|---|
| Hero name + tagline | `src/App.tsx` (~line 624, 649) |
| Navbar logo text | `src/components/ModernNavbar.tsx` |
| Footer, mobile menu | `src/App.tsx` |
| Page title / meta / OG | `index.html` |

**Theming** — `src/index.css` `@theme` block:
```css
--color-primary-container: #dc143c;  /* crimson  */
--color-secondary:         #ffb77b;  /* orange   */
--color-tertiary:          #973cef;  /* purple   */
--color-background:        #131313;  /* near-black */
```

---

## Let's Connect → WhatsApp

The contact form does **not** send email. It hands the visitor straight off to **WhatsApp** with their message pre-filled.

```
visitor submits → wa.me/918421009736?text=<name, email, message> → WhatsApp opens, they hit send
```

Number lives in `src/types.ts` as `whatsapp: "918421009736"` — digits only, with country code, no `+` or spaces.

**Where WhatsApp appears**
- **Contact Info card** — a dedicated WhatsApp row next to Email / Phone / Location
- **Digital Presence** — green WhatsApp chip alongside GitHub / LinkedIn
- **The form itself** — the submit button reads **Send on WhatsApp** and opens the chat with the message written out
- Pre-filled text: `Hi Joshua! I'm {name} ({email}) — I found your portfolio.` followed by their message

The success panel says **WhatsApp Chat Opened** and, because browsers sometimes block the pop-up, offers an **Open WhatsApp** button and **Copy Message** as fallbacks.

### Optional: email backup

`mailer.ts` can *also* mirror every submission to email when a provider is configured. It's entirely optional — skip it and WhatsApp still works.

| Priority | Provider | Environment variables |
|---|---|---|
| 1 | Resend | `RESEND_API_KEY` (+ optional `RESEND_FROM`) |
| 2 | Web3Forms | `WEB3FORMS_ACCESS_KEY` |
| 3 | SMTP / Gmail | `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` (+ `SMTP_PORT`, `SMTP_SECURE`, `SMTP_FROM`) |

```bash
cp .env.example .env     # fill in one block, or skip entirely
```

The server announces the state on boot:
```
[mailer] Email backup active via: resend — every contact message is also emailed to you.
# or
[mailer] No email backup configured — the contact form hands visitors off to WhatsApp instead.
```

## Deployment

The site needs a **Node host** because of the Express server — Vercel static alone won't run `/api/contact`.

**Option A — Node host (recommended):** Render / Railway / Fly.io
```
Build:  npm install && npm run build
Start:  npm start
```

**Option B — Vercel:** deploy the frontend statically, then convert `/api/contact` into a serverless function (`api/contact.ts`).

**Option C — Frontend-only:** drop the `/api/contact` call and use Formspree/Web3Forms directly from the client.

---

## Notes

- **Hero video playback on mobile.** The `<video>` is always rendered (previously it was skipped entirely when the OS "Reduce Motion" setting was on) with `muted`, `playsInline`, `autoPlay`, a `poster` frame and inline `playsinline` / `webkit-playsinline` attributes set before load. A gesture listener on the hero retries `play()` on first tap, which unlocks autoplay on **iOS Low Power Mode** and **Android Data Saver** — those modes block autoplay outright even for muted video. When playback is blocked (or Reduce Motion is on) a small **TAP TO PLAY** button appears in the hero.
- Hero video was compressed from **49 MB → 1.1 MB** (1440×960, 30fps, no audio). Regenerate with:
  ```bash
  ffmpeg -i original.mp4 -vf "scale=1440:-2,fps=30" -c:v libx264 -crf 25 \
    -preset slow -pix_fmt yuv420p -movflags +faststart -an src/assets/videos/hero_background.mp4
  ```
- `server.ts` seeds **no testimonials** — the message store starts empty. Real messages are held in memory only and cleared on restart; use the optional email backup or WhatsApp if you need a permanent record.
- `VisualShowroom.tsx` contains 6 hardcoded case studies; 3 of them (FlowMetrics, Quantum SaaS, TeamPro) aren't on the public GitHub — review before publishing.

See `CUSTOMIZE.md`, `CV-AUDIT.md` and `GITHUB-AUDIT.md` for the full change history.

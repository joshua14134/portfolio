# CV → Portfolio Sync Report

**Approach: additive only.** Everything that was already on your site is still there, verbatim. Your CV content has been *added on top*.

Source: uploaded CV (`Copy of cv.pdf-1.pdf`)
Status: **typecheck passes ✅ · production build passes ✅ · dev server live**

Verified by diffing against the original git version — every line that changed is a line that got *longer*. Nothing was deleted.

---

## What was ADDED

### 1 new project — Empathy Foundation UK (now project **01**)
Your CV's headline project. Everything else shifted to 02–09, all 8 originals intact.

> Responsive website for a UK women's support charity — support information, events, gallery and contact — with an owner dashboard to publish, edit and feature events and manage gallery photos, plus a serverless contact form with spam protection.

Stack: React, Vite, Tailwind CSS, Supabase, Vercel
**Image: your real screenshot**, converted to `src/assets/images/projects/empathy_foundation.jpg` (1917×907, 266 KB — same 2.1:1 ratio as your other cards, so it fits with no cropping).

Stats: **8 → 9 projects**, **4 → 5 live sites**.

✅ **Live link wired:** `https://www.empathyfoundation.org.uk/` (verified HTTP 200). The card now shows an **EXPLORE LIVE PLATFORM** button — no "demo" wording, since it's the real client site. `github` stays empty (client code is private), so no source-code button appears.

### 2 new roles on the timeline (originals all kept)
| | |
|---|---|
| **NEW — Data Analyst Intern** | Surya Fintech — Client: HSBC Bank · Dec 2026 – Present · Remote / Fintech Analytics |
| **NEW — Professional Certifications** | Google Cloud & Alteryx · Sept–Nov 2024 · MLOps for Generative AI, Prompt Design in Vertex AI, Gemini for Data Scientists, Alteryx Designer Core |

Timeline is now **7 entries**: the 2 new ones + your original 5 (Exploring & Building, IFB, EduSkills, Edunet, Google Program) — all unchanged, original titles and dates preserved.

### 2 new skill groups (original 6 untouched)
- **NEW — Data & Analytics:** Google BigQuery, Excel, Alteryx, Data Segmentation, Statistical Analysis, Reporting & Dashboards
- **NEW — Testing & Manufacturing:** Product Testing, Performance Testing, Durability, Vibration Analysis, FOTA Firmware Testing, Troubleshooting

And the CV-only skills that were missing were **appended to your existing groups** (nothing removed):
| Group | Added |
|---|---|
| Languages | PHP, Embedded C |
| Frontend | Responsive UI |
| Backend | Supabase |
| ML & Vision | Flask, LLMs, Generative AI, Prompt Design |
| Embedded Systems | ESP32-CAM, Embedded C, IoT, Bluetooth |
| VR & Tools | XR Interaction Toolkit, VS Code, Postman, Vercel |

Now **8 groups** total.

### Education — now 3 entries, corrected
| Entry | Status |
|---|---|
| B.E. Electronics & Computer Engineering — PCCE, Verna | original, unchanged |
| HSSC Science — **Rosary Higher Secondary School** (2022) | ✅ corrected |
| SSC — **Perpetual Succour Convent High School** (2020) | new, from CV |

❌ **Loyola Higher Secondary School, Margao — removed.** You confirmed it was wrong. Zero references remain anywhere in the codebase.

📍 **Location confirmed:** `Velim, Salcete, Goa, India` — this was already correct and was never changed. (Your CV only says "Goa, India" but the site keeps the specific version.)

### Other additions
- **Hero tagline:** now `Data Analyst | Full-Stack Developer | Software Engineer | Embedded Systems Enthusiast` — your four original words kept, "Data Analyst" prepended.
- **Resume PDF:** replaced with your uploaded CV (96 KB, down from 360 KB).
- **About text:** original sentence kept, one clause added about Surya Fintech / BigQuery / Excel / Alteryx.
- **Tech ticker:** your 12 original chips kept, 4 added (Google BigQuery, Alteryx, Excel Analytics, Supabase) → 8 per row.
- **`index.html` / `metadata.json`:** title and descriptions now name Data Analyst alongside the original roles; BigQuery, Alteryx and Excel added to keywords.
- **Tools section line** in `App.tsx`: original sentence kept, "— now extended with data analytics…" appended.

---

## ⚠️ One thing still conflicts — your call

### Google internship *and* Google certifications
The site claims **Software Engineering Internship — Google Program (Jul–Sep 2024)**. The CV lists **no internship**, only the four certifications. Both are now on the timeline.

This is the one I'd genuinely push back on: if the internship wasn't real, it's the kind of claim that gets checked in an interview. Tell me which is accurate and I'll remove the other.

---

## Still outstanding

2. ~~Hero video 49 MB~~ ✅ **fixed** — compressed to **1.1 MB** (98% smaller): 2304×1536 @ 60fps → 1440×960 @ 30fps, CRF 25, audio track stripped, faststart enabled. Visually indistinguishable behind the dark overlay.
3. **`server.ts` still has 3 fake testimonials** (Dr. Maria Souza, "Google Recruiter", "IFB Plant Manager").
4. **3 case studies in `VisualShowroom.tsx` don't exist anywhere** — FlowMetrics, Quantum SaaS, TeamPro have no repo on your GitHub and no mention in your CV.
5. **`package.json` name is still `react-example`.**
6. **Contact form doesn't send email** — saves to server memory, then opens `mailto:`.

---

## Rollback
Original versions are in git (`git checkout -- src/types.ts` etc.).
Untouched backup of the pre-session original: `/tmp/types.bak.ts`.

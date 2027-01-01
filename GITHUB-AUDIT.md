# GitHub Audit — `github.com/joshua14134`

Checked every link on your portfolio against your live GitHub, 1 Jan 2027.
**14 public repos found.**

---

## ✅ Link health: all green

**GitHub repo links on the site — 11 / 11 return HTTP 200**

| Project | Repo |
|---|---|
| Empathy Foundation UK | *(no public repo — client code, expected)* |
| Goa Luxe | `goa-luxe-car-rental` ✅ |
| AI Chatbot Platform | `ai-chatbot-platform` ✅ |
| The Colaco Hut | `the-colaco-hut` ✅ |
| OurPeople | `ourpeople` ✅ |
| VR Car Customization | `vr-car-customization` ✅ |
| GuardianWalk | `GuardianWalk` ✅ |
| STYLEIQ | `styleiq-shopify-theme` ✅ |
| Mogachi Ruch | `mogachi-ruch-shopify-theme` ✅ |
| Speed Detector | `Speed-Detector-using-Arduino` ✅ *new* |
| The Super Wheel | `SUPERCAR-AND-PARTS-SELLING-…` ✅ *new* |
| IC741 Tester | `Operational-Amplifier-IC741-Tester` ✅ *new* |

**Live site links — 5 / 5 return HTTP 200**

`goa-luxe-car-rental.vercel.app` · `ai-chatbot-platform-zeta.vercel.app` · `the-colaco-hut.vercel.app` · `ourpeople-omega.vercel.app` · `empathyfoundation.org.uk`

No dead links anywhere on the site. 👌

---

## 🆕 3 repos were missing from your portfolio → now added

You had public projects that weren't on the site at all. Added as projects 10–12, so the carousel now runs **01 → 12** and the stats read **12 projects**.

### 10 · Speed Detector — `Speed-Detector-using-Arduino` (C++, 1 ⭐)
> Arduino-based vehicle speed detection using dual IR sensors and a 16×2 LCD. Measures moving-vehicle speed in real time and triggers a visual warning above a set limit.

Image: your own build photo — Arduino Uno + breadboard + LCD reading *"Speed Detector / Warning! Speed!"* with the toy car. Looks genuinely good as a card.

### 11 · The Super Wheel — `SUPERCAR-AND-PARTS-…` (PHP, 1 ⭐)
> Full-stack supercar & accessories e-commerce platform — user auth, browsing, cart, checkout, and a complete admin dashboard for adding/editing/deleting inventory.

Image: your admin dashboard screenshot ("Welcome, joshua55 — Add New Part" with the parts table). Picked over the `HOME.png` hero because that one had a stray "HOME" tooltip baked into the screenshot and a broken image tile.

### 12 · IC741 Op-Amp Tester — `Operational-Amplifier-IC741-Tester`
> Compact breadboard test circuit to verify whether an IC741 op-amp works, using passive components, diodes and an LED indicator for a quick pass/fail read.

⚠️ Only image available was 783×579, so it's upscaled to 1400px and mildly sharpened. It's the softest image in the set — swap it if you have a better photo.

Your 2024 work being C++, PHP and analogue electronics is actually a strong breadth signal next to the React/Node/AI stuff. Worth showing.

---

## ⚠️ 3 problems worth fixing — on GitHub's side, not the site's

### 1. Your deployed portfolio is not publicly viewable
`portfolio-josh1444.vercel.app` → **redirects to `vercel.com/login`**

That's Vercel **Deployment Protection**. Anyone you send that link to — recruiter, client, friend — hits a login wall and bounces. The single most important thing to fix if you're sharing this URL.

*Vercel → project → Settings → Deployment Protection → Vercel Authentication → **Disabled** (or set to Standard Protection off for the production domain).*

### 2. Two of your repos point at dead live URLs
Your repo "homepage" fields are stale — these 404:

| Repo | Homepage set to | Status |
|---|---|---|
| `ai-chatbot-platform` | `ai-chatbot-platform-azure.vercel.app` | ❌ 404 |
| `ourpeople` | `ai-josh1444.vercel.app` | ❌ 404 |

Your **portfolio has the correct URLs** (`-zeta` and `-omega`), so the site is fine — but anyone clicking from GitHub hits a 404. Fix the homepage field in each repo's settings.

### 3. `h` is an empty public repo
Zero files (API returns 404 on contents). Either delete it or park it private — an empty repo named `h` on a portfolio-relevant GitHub profile reads as clutter.

---

## 💡 One opportunity

`joshua14134/joshua14134` is your **GitHub profile README** — it exists with a 4.7 KB README.md, but since your profile card shows no description, it may not be pinned/rendering. Your profile page is the first thing a recruiter sees after clicking "GitHub" in your navbar. Worth making sure it renders properly and mentions Data Analyst + Full-Stack + BigQuery/Alteryx, matching the site.

---

## Verified
```
npx tsc --noEmit   ✅
npm run build      ✅
```
Stats: **12 projects · 5 live sites**

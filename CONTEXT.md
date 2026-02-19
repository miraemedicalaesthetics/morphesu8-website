# MIRAE Medical Aesthetics — Project Context File
> Paste this file at the start of any new AI session to restore full context instantly.

---

## Clinic Details (Real — from miraeaesthetics.sg)

| Field | Value |
|---|---|
| **Clinic name** | MIRAE Medical Aesthetics |
| **Tagline** | Skin Renewal · Facial Contouring · Body Sculpting |
| **Doctor** | Dr Cherie Lau (Medical Director) |
| **Credentials** | MBBS Distinction — Queen Mary University of London; SMC + UK GMC registered; APOC accredited; Fellowship in Seoul; 15,000+ procedures |
| **Main clinic** | 6 Raffles Blvd, Parkroyal Collection Marina Bay, Level 4, #04-00MM PTD, Singapore 039594 |
| **Branch** | Toa Payoh (details on contact page) |
| **WhatsApp / Phone** | +65 8971 3116 |
| **Instagram** | @miraeaesthetics |
| **Hours** | Mon–Fri 11am–8pm · Sat 11am–4pm · Sun/PH Closed |
| **Website** | https://www.miraeaesthetics.sg |

---

## Project: Morpheus8 Website

### Repository
- **GitHub**: https://github.com/miraemedicalaesthetics/morphesu8-website
- **Vercel**: Connected via GitHub import — auto-deploys on every push to `main`
- **Local path**: `C:\Users\Cherie\Desktop\morphesu8 website\morphesu8-website\`

### Stack
- **Next.js 16** — App Router, TypeScript, static export
- **Tailwind CSS v4** — `@import "tailwindcss"` + `@theme {}` in globals.css (NO tailwind.config.ts)
- **React 19**
- **Fonts**: Playfair Display (headings) + Inter (body) via `next/font/google`

### Colour Palette
| Token | Hex |
|---|---|
| Charcoal (bg/nav) | `#1a1a2e` |
| Gold (accent) | `#c9a84c` |
| Gold light | `#e2c97e` |
| Cream (light bg) | `#faf8f3` |
| Charcoal mid | `#16213e` |

### File Structure
```
app/
├── layout.tsx          # Root layout, Playfair+Inter fonts, LocalBusiness JSON-LD
├── page.tsx            # Home — hero, Dr Lau intro, treatments, Morpheus8 spotlight
├── about/page.tsx      # About — Dr Lau credentials, philosophy, treatment list
├── treatments/page.tsx # Treatments — Morpheus8, Exosomes, PDO, Oligio, Pico
├── gallery/page.tsx    # Gallery — server component (client logic in GalleryGrid)
├── faq/page.tsx        # FAQ — FAQPage JSON-LD, 15 Q&As (client logic in FaqAccordion)
├── contact/page.tsx    # Contact — form, WhatsApp, map, hours, ContactPage JSON-LD
├── sitemap.ts          # Auto sitemap
└── robots.ts           # Auto robots.txt

components/
├── Navbar.tsx          # Sticky nav, hamburger mobile menu, active link highlighting
├── Footer.tsx          # Two locations, WhatsApp, @miraeaesthetics, hours
├── SchemaOrg.tsx       # JSON-LD script injector
├── ContactForm.tsx     # Enquiry form with success state (client)
├── FaqAccordion.tsx    # Animated accordion (client — extracted so FAQ page stays server)
└── GalleryGrid.tsx     # Category filter + card grid (client — extracted so Gallery page stays server)
```

### Key Rules
- **`'use client'` components cannot export `metadata`** — always extract interactive parts into a separate client component and keep the page file as a server component
- All pages are **fully static** (SSG) — no API routes, no dynamic rendering
- **Real address**: Parkroyal Collection Marina Bay (not Orchard)
- **Real phone**: +65 8971 3116 (not 6123 4567)

---

## Treatments (Real)

| Treatment | Key Details |
|---|---|
| Morpheus8 RF Microneedling | Up to 4mm depth, 1–3 days downtime, 3 sessions / 4–6 wks apart, safe for Asian skin |
| Morpheus8 + Edelweiss ExoPRO™ Exosomes | Premium protocol — exosomes applied post-treatment to accelerate recovery |
| Pico Laser + Exosomes | Pigmentation, pores, rejuvenation |
| PDO Liquid Threadlift | From S$588, lasts up to 1.5 years — lifting without adding volume |
| Oligio (Korean Thermage) | From S$1,800, ~1 year results, needle-free monopolar RF |
| CO₂ Laser | Resurfacing, scar remodelling |
| Eye Bags, Enlarged Pores, Acne/Scars, Injectables | Additional treatments |

---

## SEO / Schema

- **LocalBusiness + MedicalBusiness** JSON-LD in `app/layout.tsx` (every page)
- **FAQPage** JSON-LD in `app/faq/page.tsx`
- **ContactPage** JSON-LD in `app/contact/page.tsx`
- Per-page `metadata` exports with title, description, OG tags, canonical URL
- `sitemap.ts` → `/sitemap.xml`
- `robots.ts` → `/robots.txt`

---

## Dev Commands

```bash
# Navigate to project
cd "C:\Users\Cherie\Desktop\morphesu8 website\morphesu8-website"

# Start dev server
npm run dev
# → http://localhost:3000

# Production build check
npm run build

# Push changes to GitHub (auto-deploys to Vercel)
git add .
git commit -m "your message"
git push
```

---

## Git / Deployment

- **Branch**: `main`
- **Remote**: `https://github.com/miraemedicalaesthetics/morphesu8-website.git`
- **Vercel**: Connected to GitHub — every push to `main` triggers auto-deploy
- **GitHub account**: miraemedicalaesthetics (personal account)

---

## Common Future Tasks

| Task | Where to look |
|---|---|
| Update phone/address | `components/Footer.tsx` + `app/contact/page.tsx` + `app/layout.tsx` (JSON-LD) |
| Add/edit a treatment | `app/treatments/page.tsx` |
| Add an FAQ | `app/faq/page.tsx` — add to `faqs` array |
| Change colours | `app/globals.css` — `@theme` block |
| Add a new page | Create `app/[pagename]/page.tsx`, add to `Navbar.tsx` + `Footer.tsx` + `app/sitemap.ts` |
| Add real photos | Put images in `public/`, reference with `next/image` |
| Add real before/after photos | `components/GalleryGrid.tsx` — update `galleryItems` array |

---

*Last updated: February 2026 — website built with Next.js 16, deployed on Vercel via GitHub*

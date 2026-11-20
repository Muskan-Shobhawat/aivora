# AIVORA Technologies — Website

Static marketing site built with **Next.js 15 (App Router)**, **Material UI 6** and **Framer Motion**.

## Pages
- `/` Home · `/about/` About Us · `/contact/` Contact Us
- `/services/` overview + 7 detail pages generated from `src/data/services.js`:
  web-development, app-development, ai-integrations, graphic-designing, video-editing, social-media-management, digital-marketing

## Develop
```bash
npm install
cp .env.example .env.local   # set your contact email
npm run dev                  # http://localhost:3000
```

## Build & deploy (static)
```bash
npm run build                # outputs plain HTML/CSS/JS to /out
npm start                    # preview /out locally
```
Upload the `out/` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger, cPanel…).

## Contact form
Forms post straight to [FormSubmit](https://formsubmit.co) — no backend needed.
1. Set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local` (or edit `src/config/site.js`) and rebuild.
2. Submit the form once from the live site → FormSubmit emails an **activation link** to that inbox. Click it; every later submission is delivered.

## Customising
- Brand info, phone, socials, hours: `src/config/site.js`
- Service content, images, FAQs: `src/data/services.js`
- Colours / typography / light & dark palettes: `src/theme/theme.js`
- Logo (vector mark used in nav, loader, favicon): `src/components/Logo.js`, `src/app/icon.svg`

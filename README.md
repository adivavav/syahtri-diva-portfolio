# Syahtri Diva Portfolio (v2)

Personal portfolio website built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Three.js.

## Features

- **Bilingual (`ID` / `EN`)** interface with instant switching and matching **ATS CV PDFs** accessible directly from the navbar (`CV`).
- **Interactive Hero Poster:** Formal 3D physics lanyard (`FormalLanyard`), interactive 3D notification bell (`Bell3D`), GPA progress ring, and 5 competency tiles.
- **Education & Software Skills:** Centered editorial timeline and auto-scrolling authentic brand logo marquee (pauses on hover, touch, keyboard focus, and reduced motion).
- **Certificates (`5` credentials):** Year-grouped editorial timeline with full-resolution Lightbox viewer, plus a dedicated 2-column image card view when opened directly from the mobile navbar menu.
- **Projects (`10` projects across Web, Data Analysis & Android):**
  - Scroll-calibrated 3D retro computer (`RetroComputer3D`).
  - Stationary Full-HD 3D Studio Monitor & Titanium Smartphone video walkthrough stage (`DeviceDemo3D`) on desktop, and a persistent-WebGL rotating 3D image showcase (`MobileStage3D`) on mobile.
  - Web-type grouped searchable archive (`Brand Profile`, `Web App Kantor & SaaS`, `POS`, `Portal Layanan & Transaksi`, `Analisis Data`, `Android`) with structured bilingual **Case Studies** (`CaseStudyModal`).
- **Contact Bento Footer:** Asymmetric responsive Bento grid with Gmail compose links, one-click email copy, LinkedIn, and GitHub showcase.
- **Security & Accessibility:** Strict production CSP (no `unsafe-eval`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy`, `HSTS`, `safeExternalUrl()` / `safeContactUrl()` validation, WCAG AA/AAA contrast, and `44x44px` minimum tap targets.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Admin Dashboard (`/admin`)

1. Generate your private hashed admin credentials locally (never committed to Git):

```bash
npm run admin:setup
```

2. Copy the printed `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, and `ADMIN_SESSION_SECRET` into **Vercel -> Settings -> Environment Variables**.
3. Locally, edits and uploaded images are stored in `.portfolio-data/portfolio.sqlite` (gitignored). For persistent writes in Vercel production, add `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` to Vercel Environment Variables.

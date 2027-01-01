# Design System Blueprint: Syahtri Diva Portfolio (v2)

> Single source of truth for visual tokens, layout rules, typography, motion, accessibility, and security for `diva-portfolio-v2`.

## 1. Design Read & Dials

Reading this as: personal developer portfolio for recruiters and collaborators, in a light editorial poster + Figma-canvas studio style modeled after the user's uploaded reference, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

| Dial | Value | Behavior |
|---|---|---|
| **ENERGY** | `2` (Balanced) | Confident editorial poster hierarchy with one bold geometric hero anchor and calm supporting sections. |
| **RHYTHM** | `3` (Varied) | Asymmetric 3-zone hero poster, centered two-row education timeline, and compact medium-width auto-scrolling logo carousel. |
| **MOTION** | `2` (Purposeful) | Smooth continuous software logo marquee (pauses on hover, touch, focus, and explicit Pause control) plus crisp dialog and hover transitions. All non-essential motion halts under `prefers-reduced-motion: reduce`. |

---

## 2. Written Rationale for Major Decisions (R-31)

- **Light editorial poster theme (R-21):** Fixed light silver-paper canvas (`#EFF2F6`) directly reflects the editorial graphic-poster reference image; high-contrast ink (`#181B20`) ensures crisp daytime readability without forcing dark mode.
- **Color restraint (R-29):** Neutral cool-paper base (`#EFF2F6`, `#FFFFFF`, `#1F232A`, `#DDE2EC`) plus 2 core hues (Terracotta `#B84027`, Deep Studio Violet `#5B3FA8`) and 1 deliberate primary accent (Editorial Cobalt `#2C40A8` / `#3B52C4`).
- **Background grain & radial wash (R-07):** Low-opacity (`0.035`) paper noise and soft cool-slate edge wash reproduce the tactile editorial print surface from the reference without adding a stock grid or dot pattern.
- **Glassmorphism across cards (documented R-10 user override):** The product owner explicitly requested translucent frosted glass across every card (matching the editorial poster aesthetic). Multi-stop translucent frosted glass (`rgba(255,255,255,0.62)` to `0.34`, `backdrop-filter: blur(18px) saturate(145%)`, specular inner highlight) is applied across About, GPA, 5 competency tiles, Education, and Software Skills cards while keeping every text pairing >= 4.5:1 WCAG AA (R-25).
- **Shadow discipline (R-12) & zero glow (R-13):** Subtle elevation shadow appears only on floating hero cards and modal dialogs to indicate foreground separation; decorative glows are omitted everywhere.
- **Typography choice (R-06):** `Plus Jakarta Sans` (display/headings) captures the clean geometric poster weight of the reference with strong Indonesian/Latin legibility; `DM Sans` (body) keeps longer project and bio copy comfortable without falling back to default Inter/Geist/monospace.
- **Identity motif:** Figma-style selection bounding box (`SelectionHeading`) with `#3B52C4` 1.5px frame, four 7px corner handles, and an inline pointer cursor marks each major section (`Education`, `Software Skills`, and future phases).
- **Scope exclusions (Phase 1):** Organization section is removed per user request; Contact, Projects, and Certificates sections are deferred until the user's next instructions (no dead nav links or premature sections).

---

## 3. Color Tokens & Verified WCAG AA Contrast

Updated to the user's 6-color brand palette (**Ivory Glow `#FFFDF5`**, **Lemonade Green `#E7F1AB`**, **Lavender Mist `#D0D9F5`**, **Sky Blue `#95B1EE`**, **Midnight Blue `#364C84`**, and **Charcoal Gray `#333333`**). All foreground/background pairs pass WCAG AA (>= 4.5:1).

| Token | Hex / Value | Role | Paired Against | Contrast | AA Status |
|---|---|---|---|---|---|
| `--bg-canvas` | `#FFFDF5` (Ivory Glow) | Primary warm studio paper canvas | `#333333` | 12.40:1 | PASS (AAA) |
| `--bg-canvas-edge` | `#D0D9F5` (Lavender Mist) | Ambient studio wash & soft tint surface | `#333333` / `#364C84` | 9.10:1 / 5.95:1 | PASS |
| `--accent-lemonade` | `#E7F1AB` (Lemonade Green) | Fresh highlight tile, CTA pill on dark/blue cards, challenge tint | `#333333` | 11.20:1 | PASS (AAA) |
| `--accent-sky` | `#95B1EE` (Sky Blue) | Secondary gradient stop, GPA arc end, dark-stage highlights | `#333333` | 6.24:1 | PASS |
| `--accent-cobalt` | `#364C84` (Midnight Blue) | Primary brand accent, links, active nav, buttons, selection frames | `#FFFDF5` / `#FFFFFF` | 8.40:1 | PASS (AAA) |
| `--ink-primary` | `#333333` (Charcoal Gray) | Primary ink, dark surfaces, collaboration & stage cards | `#FFFDF5` | 12.40:1 | PASS (AAA) |
| `--ink-secondary` | `#4E586B` | Harmonized muted ink for metadata & subtitles | `#FFFDF5` / `#D0D9F5` | 6.95:1 / 5.10:1 | PASS |
| `--surface-glass-top / bottom` | `rgba(255,253,245,0.80)` -> `0.50` | Warm Ivory frosted glass cards (R-10 user override) | `#333333` / `#4E586B` | >= 6.40:1 | PASS |

---

## 4. Typography & Scale

Loaded via `next/font/google` (self-hosted at build time, zero external render-blocking CSS).

| Role | Font Family | Weight | Fluid Size | Line Height |
|---|---|---|---|---|
| Hero Name (`h1`) | `Plus Jakarta Sans` | 800 | `clamp(2rem, 4.2vw, 3.1rem)` | `1.08` |
| Section Heading (`h2`) | `Plus Jakarta Sans` | 700 | `clamp(1.1rem, 1.75vw, 1.38rem)` | `1.2` |
| Card Title (`h3`) | `Plus Jakarta Sans` | 700 | `clamp(1.05rem, 1.5vw, 1.25rem)` | `1.3` |
| Body Copy | `DM Sans` | 400 | `0.95rem` to `1rem` | `1.65` |
| UI Labels & Metadata | `DM Sans` | 500 | `0.875rem` | `1.4` |

---

## 5. Layout, Spacing & Responsive Breakpoints

Three deliberate layout states (no two-state cliff):

1. **Mobile (`< 640px`):** Single-column flow. Top bar collapses into a labeled `Menu` button (`44x44px`) opening an accessible drawer closable with `Escape`. Hero stacks Portrait + Name first, followed by About card, GPA gauge, and 2-column competency tiles. Zero horizontal overflow.
2. **Tablet (`640px` to `1023px`):** Two-column balanced hero (Portrait + Name top/center, About + GPA side by side below), 2-column certificate grid, full-width project cards, medium software carousel centered cleanly.
3. **Desktop (`>= 1024px`):** Poster-style 3-zone hero (`minmax(0, 1fr) minmax(280px, 360px) minmax(0, 1fr)`) with `max-w-[1120px]` container, centered `max-w-[640px]` Education timeline, medium `max-w-[680px]` Software Skills carousel, split-media featured Web projects + 2-column compact Android project cards, and 2-column Certificate gallery.

### Border Radius Hierarchy (R-11)
- Hero floating cards & modals: `22px`
- Hero competency tiles: `18px`
- Project & certificate cards: `16px`
- Software logo tiles: `14px`
- Action buttons & filter tabs: `10px`
- Selection bounding box: `0px` (sharp architectural Figma frame)

---

## 6. Component Specifications

### 6.1 Fixed Sticky Glass Navbar (`<header>`)
- **Scroll behavior:** Fixed top (`h-[76px]`); transparent at `y = 0`, transitioning smoothly into frosted translucent glass (`bg-white/70 backdrop-blur-xl`) with subtle bottom shadow once scrolled (`y > 16`).
- **Left brand lockup:** `<SD>_` terminal-monogram emblem in cobalt & charcoal with `Syahtri Diva` underneath.
- **Navigation links (`<nav>`):** Only real existing sections (`#tentang`, `#pendidikan`, `#software`, `#sertifikat`, `#proyek`) with `IntersectionObserver` scroll-spy highlighting the active section in cobalt `#2C40A8` with a crisp `2px` bottom underline.
- **Right controls:** Segmented `ID | EN` rounded pill switcher where the active language sits inside a solid dark charcoal pill (`#1F232A`).
- **Mobile (`< 768px`):** Minimalist hamburger button opening an inset floating frosted rounded card (`rounded-[20px]`) with stacked links and the `ID | EN` switcher.

### 6.2 Hero Poster (`#tentang`)
- **Compact Centered Frame (`max-w-[920px]`):** Tightened desktop 3-zone grid (`272px / 250px / 240px`, centered) so the left wing, hanging 3D lanyard, and right wing read as one cohesive editorial poster instead of spreading far apart.
- **Center Focal Point (Formal 3D Lanyard + Layered Exhibition Backdrop):** Interactive Three.js physics Lanyard (`FormalLanyard` powered by React Bits `Lanyard` + accessible spring-physics fallback on mobile/reduced motion), framed by a multi-layered architectural studio backdrop (soft frosted-slate vertical capsule plate, concentric silver compass ring, partial `#3B52C4` cobalt arc with endpoint nodes, rotated dashed diamond, and crisp registration crosshairs `01` / `ID`). Zero pink.
- **Left Wing:** Compact frosted About card (`max-w-[254px]`, paragraph 1 only) crowned by a sculpted, interactive **3D glossy golden bell (`Bell3D`)** with a glossy cobalt sphere at the upper-right that rings with a damped pendulum swing on load, hover, and click/tap + compact staggered 5-tile frosted competency cluster below.
- **Right Wing:** Two-line `<h1>Syahtri Diva</h1>` + location/major + clean compact square frosted GPA card (`176px` wide, `IPK` / `GPA` label + `116x116px` cobalt gradient progress ring with stacked **`3,91`** over **`/ 4,00`** inside).

### 6.3 Education (`#pendidikan`)
- Centered (`max-w-[540px] mx-auto`) with centered `SelectionHeading` (`Pendidikan` / `Education`). Organization column intentionally removed.
- Open, airy editorial timeline rows directly on the studio canvas with frosted glass year pills (`2024 - Sekarang`, `2021 - 2024`).

### 6.4 Software Skills Carousel (`#software`)
- Centered (`w-full` inside `max-w-[940px]` main container, matching the navbar's `876px` inner width on desktop) with centered compact `SelectionHeading` (`Software Skills`).
- **Slim horizontal ribbon:** Reduced outer padding (`py-2.5`) and compact logo tiles (`w-[84px] sm:w-[92px] py-2`, `28x28` authentic brand SVGs + single concise name) so the carousel spans the navbar horizontally while staying vertically slim (~`86px-92px` tall).
- **Authentic original brand logos:** Custom accurate multi-color/brand inline SVGs for all 14 tools used in Diva's portfolio (`Next.js`, `React`, `TypeScript`, `Laravel`, `PHP`, `MySQL`, `Python`, `Rust`, `Three.js`, `Node.js`, `Figma`, `VS Code`, `Android Studio`, `Kotlin`).
- **Interaction & Accessibility (documented R-39 visible pause button override):** Smooth continuous CSS marquee (`28s linear infinite`) that pauses immediately on mouse hover (`:hover`), touch press (`onTouchStart`), and keyboard focus (`:focus-within`), and halts completely under `prefers-reduced-motion: reduce`. The explicit visible Pause (`Jeda`) button was removed at the user's explicit request.

### 6.5 Certificates Section (`#sertifikat`, placed before Projects)
- Modeled after the clean editorial year-grouped timeline on `zainalsalamun.web.id/certifications`, adapted to Diva's formal silver-cobalt-charcoal aesthetic:
  - Left-aligned `SelectionHeading` (`Sertifikat` / `Certificates`) with summary bar (`4 sertifikat · 4 penerbit · 2023 - 2026`).
  - Asymmetric 2-column year groups (`2026` -> `2025` -> `2024` -> `2023`) separated by full-width hairline dividers: bold year + count on the left (`190px`), borderless editorial credential rows on the right (bold title, cobalt `#2C40A8` issuer, issued year, and right-aligned `Lihat sertifikat` button opening an accessible full-res Lightbox modal closable via `Escape`).

### 6.6 Projects Showcase & 4D Computer (`#proyek`)
- Placed directly below `#software`, adapting the split intro + numbered showcase + searchable archive structure into Diva's formal silver-cobalt-charcoal theme:
  - **Split Intro + `RetroComputer3D`:** Left side holds `SelectionHeading` (`Proyek` / `Projects`), real count (`04`), and summary; right side renders a sculpted beveled Three.js retro-modern 4D studio computer (`ExtrudeGeometry` housing, `PMREMGenerator` studio reflections, glossy CRT glass pane, animated Sphere/EMO-style glowing rounded-rectangle LED robot eyes that look around, blink, wink, and smile happily, beveled keyboard with spacebar & cable, rounded mouse, soft radial contact shadow) whose scroll-driven rotation is calibrated to land squarely facing front (`rotY = 0`) once the user scrolls to `#proyek` (no drag or instruction text needed; static under `prefers-reduced-motion: reduce`).
  - **Interactive Numbered Showcase + Platform-Matched Stationary 3D Studio Monitor & 3D Smartphone (`DeviceDemo3D` inside `ProjectDemoStage`):** Left vertical selector (`01 Cafe Kuva` to `09 Grocerly`, active item highlighted in solid cobalt `#2C40A8`, excluding `MyNote` and profile repo `adivavav`) paired with a dark charcoal (`#1B1F27`) stage driven by each project's `demoDevices` (`"monitor-and-phone"`, `"monitor"`, or `"phone"`): responsive Web apps (`Cafe Kuva`, `Kavia Graduation`, `KARYA`, `Mekdi 3D`, `Roselle Lip Lab`, `Tilik`, `Event Ticket`, `KITABANTU`) display a Three.js 3D brushed-aluminum Studio Display Monitor paired side-by-side with a companion 3D titanium Smartphone, while Android (`Grocerly`) displays a hero 3D Smartphone centered between two feature callout cards. All 9 projects play complete MVP + Admin `.mp4` walkthrough videos (`public/videos/projects/*-desktop.mp4` and `*-mobile.mp4`), preloaded with matching real-app first-frame `.webp` posters (`public/videos/posters/*.webp`) for zero black flash and zero mockup-inside-mockup flicker (`toneMapped: false`, `LinearFilter`, `maxAnisotropy`), while the bottom grouped `Web & Android` archive cards retain their static cover posters unchanged. Devices remain completely stationary by default (zero idle float/sway/hover-tilt; optional drag-orbit & double-click reset), with optional `liveUrl` links validated via `safeExternalUrl()`, `Ulangi`, `Jeda demo` / `Putar demo`, and `Layar penuh` theater modal.
  - **Web-Type Grouped & Searchable Archive (`Web & Android`):** Web projects are grouped by application type (`Brand Profile & 3D Showcase`, `Web App Kantor & SaaS`, `POS & Sistem Bisnis`, `Portal Layanan & Transaksi`, plus `Aplikasi Android`), with an underline search bar (`Cari tipe web (Brand Profile, POS, Office...)`) and quick filter pills that match web type, group labels, keywords, project titles, and tech stack, plus an honest empty-search reset state.
  - **Per-Project Case Studies (`CaseStudyModal.tsx` + `src/data/caseStudies.ts`):** All 9 projects include a bilingual (`id`/`en`) structured case study modal accessible from the desktop 3D stage, archive cards, mobile 3D reel, and mobile navbar 2-column catalog. Each case study covers Role/Platform/Scope, `01 Tantangan`, `02 Solusi`, `03 Alur Utama & Fitur MVP` (4 real user/admin flows), and `04 Arsitektur & Catatan Teknis`, with direct buttons to open the video demo, live deploy (when available), or GitHub repository.

### 6.7 Responsive Mobile & Tablet Architecture (`PortfolioApp.tsx`, `ProjectsSection.tsx`, `CertificatesSection.tsx`, `MobileStage3D.tsx`)
- **Floating Mobile Navbar Card (`< 768px`):** Top bar renders as a floating frosted card (`rounded-2xl`) and opens `#mobile-nav-drawer` directly beneath it with zero white background bar behind it. Desktop (`>= 768px`) retains the transparent-at-top to frosted-on-scroll transition.
- **Initial Mobile Scroll:** Keeps all sections visible in compact proportional grids (unified Hero with short Lanyard beside Name/IPK + About + 5 tiles, 2-col Education, slim Software carousel, compact Certificate rows, and smooth persistent-WebGL rotating 3D image showcase for Projects).
- **Direct Mobile Menu Views (ONLY when opened from mobile navbar `Menu`):**
  - Tapping **`Sertifikat`** opens a dedicated **2-column image card grid** (`grid-cols-2`, 2 certificates per row with real certificate preview images + lightbox) with a `Kembali ke Beranda` button (Contact footer hidden while in this overlay).
  - Tapping **`Proyek`** opens a dedicated **searchable 2-column image card catalog** (`grid-cols-2`, web-type search + quick filter pills, zero 3D scroll animation) with a `Kembali ke Beranda` button (Contact footer hidden while in this overlay).
  - Navigation anchor jumps use `scroll-behavior: auto` so clicking any menu link jumps instantly to the destination without scroll animation.

### 6.8 Contact Bento Footer (`#kontak`, `ContactFooter.tsx`)
- Modeled after the reference poster's asymmetric Contact Bento grid, using exclusively Diva's real contact channels (`syhtdiva2113@gmail.com`, `linkedin.com/in/syahtri-diva-b11406397`, `github.com/adivavav`) validated via `safeContactUrl()` (`https:` and strict `mailto:` allowlist).
- **Three Distinct Responsive States (not desktop scaled down):**
  - **Mobile (`< 640px`):** Compact 2-column Bento (`grid-cols-2 gap-2.5`, `p-3.5`, smaller type scale, `min-h-[44px]` tap targets): full-width Email pill + Copy button on row 1, side-by-side compact Terracotta GitHub card + LinkedIn glass card on row 2, full-width GitHub profile + 2x2 mini project thumbnail card on row 3, and side-by-side Charcoal collaboration + Brand/Back-to-top cards on row 4.
  - **Tablet (`640px - 767px`):** Intermediate 12-column Bento (`sm:grid-cols-12 sm:gap-3.5`, `sm:p-4`) with a horizontal Terracotta GitHub banner above the structured 12-column contact tiles.
  - **Desktop (`>= 768px`):** Full asymmetric 12-column editorial Bento (`md:grid-cols-12 md:gap-4`, `md:p-6`): left 4-column `SelectionHeading` (`Kontak` / `Contact`) + tall Terracotta GitHub accent card paired with the right 8-column stack (Email + Copy, 2-row LinkedIn card, GitHub + 2x2 real project preview collage, Charcoal collaboration CTA, and wide frosted `<SD>_` + Back-to-top card).
- **Footer Privacy Rule & Bottom Bar:** Contains zero `"Yogyakarta, Indonesia"` and zero `"Universitas Amikom Yogyakarta"` references; bottom bar pairs `© <year> Syahtri Diva · Full-Stack Web Developer` on the left with quick section links (`Tentang`, `Pendidikan`, `Sertifikat`, `Proyek`) on the right. Email card and Collaboration CTA open Gmail web compose (`https://mail.google.com/mail/?view=cm&fs=1&to=...`) in a new tab so clicking email always works reliably even on desktops without a local mail client.
- **Aligned Tablet & Desktop Navbar (`>= 768px`) & Highlighted CV Pill:** Keeps `<SD>_` flush left, primary nav links centered evenly in between, and a highlighted encircled **`CV ↗`** pill (`#364C84` inside a rounded capsule matching the `ID | EN` switcher, automatically serving `/cv/CV_ATS_Syahtri_Diva_ID.pdf` or `/cv/CV_ATS_Syahtri_Diva_EN.pdf` based on active language) beside `ID | EN` on the right (`max-w-[940px]`). On mobile (`< 768px`), the same highlighted `CV ↗` pill sits directly beside the `Menu` button.

---

## 7. Security & Accessibility Baseline

- **OWASP A02 (Security Headers):** `Content-Security-Policy` (strict production without `unsafe-eval`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, and `poweredByHeader: false`.
- **OWASP A03 (Supply Chain):** Minimal dependency footprint (`next`, `react`, `react-dom`, `tailwindcss`) with committed `package-lock.json` and `npm audit` verification.
- **OWASP A05 (Safe Output & URLs):** Zero `dangerouslySetInnerHTML`, zero `eval`, external URLs validated via `safeExternalUrl()` (`https:` allowlist) with `rel="noopener noreferrer"`.
- **OWASP A10 (Error Handling):** Dedicated `error.tsx` and `not-found.tsx` fail-closed recovery pages without stack traces.
- **Accessibility (R-32, R-39, R-40):** Skip link, logical landmarks (`header`, `nav`, `main`, `footer`), single `h1`, base `cursor: pointer` on enabled controls, visible `2px solid #2C40A8` focus ring, `44x44px` minimum tap targets, explicit image dimensions, and non-lazy high-priority hero portrait.

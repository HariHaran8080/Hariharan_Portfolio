# Hariharan T — Full-Stack Developer Portfolio

A fast, responsive personal developer portfolio built with React 19, TypeScript, Vite, and Tailwind CSS. Designed with a Neo-Brutalist terminal aesthetic, interactive micro-animations, dark/light theme switching, and production Core Web Vitals optimizations.

## Features

- **Interactive Hero Terminal**: Code-styled hero card with interactive traffic-light controls, an idle-deferred HTML5 `<canvas>` ASCII noise backdrop, and a hover/tap Morse code scramble decoder.
- **Physics-Driven Theme Toggle**: Desktop pull-cord theme switcher persisting user preference cleanly across dark and light modes.
- **Filterable Skills Matrix**: Category tabs (`Frontend`, `Backend`, `AI & GenAI`, `Databases`, `Cloud & Deployment`) with custom inline SVG tech icons.
- **Retro Pager Receipt Contact Card**: Viewport-triggered LCD sequence that animates and prints a contact receipt with direct email, GitHub, and LinkedIn links.
- **Interactive Footer**: Custom SVG emblem, hover/tap Thirukkural cipher-to-English translator, and a live graduation countdown timer (`MO:DAY:HR:MIN:SEC`).
- **Performance & Security Hardened**: Code-split below-the-fold sections (`React.lazy` + `LazyMotion`), non-blocking async font loading with metric-matched fallback `@font-face` rules, `content-visibility: auto` on offscreen sections, and strict CSP/security headers for Vercel, Netlify, and Cloudflare Pages.

---

## Tech Stack

- **Framework**: React 19, TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 3, PostCSS, `clsx`, `tailwind-merge`, `class-variance-authority`
- **Animation & Physics**: Motion (`motion/react-m` with `LazyMotion`), `pullcord`, Lenis smooth scrolling
- **Linting**: Oxlint
- **Deployment**: Vercel / Netlify / Cloudflare Pages

---

## UI Components & Component Platforms Used

This project combines primitives from modern React UI component libraries with custom interactive components:

| Component / Feature | Source / UI Platform | File Location |
| :--- | :--- | :--- |
| **FlipButton** (`Home` / `Top`) | **Animate UI** (`animate-ui.com`) | `src/components/animate-ui/components/buttons/flip.tsx` |
| **LiquidButton** (`Live Demo`, `GitHub`) | **Animate UI** (`animate-ui.com`) | `src/components/animate-ui/components/buttons/liquid.tsx` |
| **Slot** (Composable Motion Primitive) | **Animate UI** (`animate-ui.com`) | `src/components/animate-ui/primitives/animate/slot.tsx` |
| **SlidingNumber** (Countdown Digits) | **Motion Primitives** (`motion-primitives.com`) | `src/components/core/sliding-number.tsx` |
| **PullCord** (Theme Toggle Rope) | **PullCord** (`pullcord` npm package) | `src/components/PullCordTheme.tsx` |
| **Lucide Icons** (UI Controls) | **Lucide React** (`lucide.dev`) | Used across `Navbar`, `Education`, `ReceiptPrinter` |
| **CountUp** (Animated Stats) | **Custom** (React Bits `CountUp`-style ref animation) | `src/components/CountUp.tsx` |
| **RollingText** (Staggered Nav Hover) | **Custom** (CSS staggered text roll) | `src/components/RollingText.tsx` |
| **MarkerHighlight** (Animated Heading Sweep) | **Custom** (Motion highlight reveal) | `src/components/ui/marker-highlight.tsx` |
| **AsciiCanvas** (Hero Backdrop) | **Custom** (HTML5 2D Canvas noise field) | `src/components/Hero.tsx` |
| **MorseEasterEgg & KuralCard** | **Custom** (Character-scramble decoders) | `src/components/Hero.tsx`, `src/components/Footer.tsx` |
| **TrafficLight** (Terminal Window Controls) | **Custom** (Interactive inline SVG) | `src/components/TrafficLight.tsx` |
| **ReceiptPrinter** (Contact Pager) | **Custom** (CSS stepped feed + React state) | `src/components/ReceiptPrinter.tsx` |
| **DoomsdayClock** (Countdown Clock) | **Custom** (Time calculation + `SlidingNumber`) | `src/components/Footer.tsx` |

---

## Project Structure

```text
Persona-Portfolio/
├── public/
│   ├── _headers            # Security & immutable cache headers (Netlify / Cloudflare)
│   ├── logo.svg            # Receipt logo
│   ├── printer-logo.jpg    # Compressed pager emblem
│   ├── resume.pdf          # Hosted resume PDF
│   └── robots.txt          # Crawler configuration
├── src/
│   ├── components/         # Section, UI library, and custom interactive components
│   ├── context/            # ThemeContext (dark/light persistence)
│   ├── data/               # Profile config, skills, experience, and projects data
│   ├── types/              # Shared TypeScript interfaces
│   ├── App.tsx             # Root shell with deferred below-the-fold & Lenis loading
│   ├── index.css           # Tailwind layers, theme variables, metric font fallbacks
│   └── main.tsx            # Entry point with async web font loading
├── index.html              # SEO meta tags and document shell
├── vercel.json             # Vercel security & cache headers
└── vite.config.ts          # Vite configuration with chunk splitting
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation & Local Development

```bash
git clone https://github.com/HariHaran8080/Hariharan_Portfolio.git
cd Hariharan_Portfolio
npm install
npm run dev
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

---

## Deployment

Configured out of the box for static hosting on **Vercel**, **Netlify**, or **Cloudflare Pages**:

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Security & Caching**: Configured in `vercel.json` and `public/_headers` with `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and immutable caching for hashed assets.

---

## Contact

- **Name**: Hariharan T
- **Email**: hariharan64482@gmail.com
- **GitHub**: https://github.com/HariHaran8080
- **LinkedIn**: https://www.linkedin.com/in/hariharan044/

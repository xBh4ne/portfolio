# Jason Bini | Personal Portfolio

<p align="center">
  <a href="https://www.jasonbini.dev">
    <img src="https://img.shields.io/badge/Live%20Portfolio-jasonbini.dev-58A6FF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/xBh4ne">
    <img src="https://img.shields.io/badge/GitHub-xBh4ne-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile" />
  </a>
  <a href="https://linkedin.com/in/jasonbini">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

Personal portfolio of **Jason Bini**, Fullstack Developer based in Tolentino (MC), Italy. A dark editorial portfolio with bilingual static routes, an interactive Three.js pixel-ribbon sculpture, motion with a persistent switch and a full-bleed editorial layout.

**Live website:** [www.jasonbini.dev](https://www.jasonbini.dev)

---

## Highlights

- **Editorial-tech design** — solid near-black surfaces, warm off-white type and a muted purple accent. Instrument Sans carries the reading hierarchy and italic emphasis, Geist Mono is reserved for small metadata, and JB Dot (custom dot-matrix, built on Doto) appears only on the most prominent display text: hero headline, stats figures, footer wordmark, brand and preloader.
- **Reviewed against no-slop-ui** — no glassmorphism, no decorative gradients, glows or gradient text, no pill buttons or oversized radii, no eyebrow-label template and no decorative marquee. Controls use 6–8px radii, framed work uses 12px radii.
- **Bilingual static routes** — `/it` (default) and `/en`, fully rendered on the server with localized metadata, `hreflang`, canonical URLs, sitemap alternates and JSON-LD.
- **Motion with an off switch** — on every load the hero plays a full entrance where each piece arrives differently (header drops in, intro slides from the left, the kicker skews in, `FULLSTACK` letters drop from below with alternating tilt, `DEVELOPER` letters slide in from the right, the paragraph blurs up from bottom-left, actions enter from bottom-right, the scroll cue rises, the 3D hero scene scales/rotates in from the right and the canvas constellation fades up). Scroll reveals alternate between rise, slide-left, slide-right, scale, tilt and blur; Lenis adds lerp-based wheel smoothing with eased anchor/menu navigation (paused while the menu is open); React Bits `ScrollFloat` animates the section titles with a gold-to-ivory scroll-scrubbed split, and React Bits `BlurText` reveals the section descriptions word by word; GSAP + ScrollTrigger handle the hero copy drift, the service row highlight that follows the reading line and the stats pop-in; plus a kinetic hero title (letters react to the pointer on desktop and wave on touch), a pixel-constellation canvas, a lazy-loaded Three.js pixel-ribbon sculpture (instanced rounded cubes with gold accents, environment lighting, orbiting ring and satellite, pointer parallax, drag to spin with inertia, click/tap pulse, static SVG fallback while loading or when motion is off), orbit rotation and portrait clip reveal, a lighter footer with an always-on per-letter wave wordmark (CSS transform only, still when the page is idle), staggered menu entrance, magnetic CTAs, custom cursor, pixel burst on click, project tiles that reveal in different directions on a reverse-chronological grid with the latest project as a wide featured tile, an interactive tech-stack console with per-technology detail panel and icons, count-up stats and a fixed section rail with active section tracking. A header toggle disables every non-essential animation (CSS and JS alike) and persists in `localStorage`; with motion off the Three.js, Lenis, GSAP and React Bits modules are never loaded and plain static fallbacks stay visible. `prefers-reduced-motion` is respected by default.
- **Mobile-first performance** — Server Components by default, lazy-loaded Motion features, three self-hosted font families (JB Dot, derived from Big Shoulders OFL, only on display text), AVIF/WebP responsive images, native touch scrolling and smooth scrolling layered on native scroll position. Production build audited with Lighthouse: **100 Performance / 100 Accessibility / 100 Best Practices / 100 SEO** on mobile and desktop (local throttled audit, December 2026).
- **Accessible interactions** — projects shown as a full grid in reverse-chronological order (latest project as a wide featured tile above the smaller tiles), focus-trapped full-screen menu, visible focus rings, skip link, native form validation and a custom bilingual 404 page.
- **SEO complete** — localized Open Graph/Twitter images, favicons, web manifest, `robots.txt`, localized sitemap and structured data (`Person`, `WebSite`, `ProfilePage`).

## Tech Stack

| Technology                                                             | Purpose                                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [Next.js 16](https://nextjs.org/) (App Router, Turbopack)              | Application framework                                                              |
| [React 19](https://react.dev/) + React Compiler                        | UI and rendering                                                                   |
| [TypeScript](https://www.typescriptlang.org/)                          | Type safety                                                                        |
| [Tailwind CSS 4](https://tailwindcss.com/) + CSS variables             | Layout and styling                                                                 |
| [Motion 15](https://motion.dev/) (`LazyMotion` + `m`)                  | Menu overlay transitions                                                           |
| CSS scroll-driven animations                                           | Zero-JS scroll reveals                                                             |
| [Three.js](https://threejs.org/)                                       | Interactive 3D hero sculpture (lazy-loaded)                                        |
| [Lenis](https://lenis.darkroom.engineering/)                           | Smooth scrolling (lazy-loaded, disabled when motion is off)                        |
| [GSAP](https://gsap.com/) + ScrollTrigger                              | Scroll cinematics (loaded on first scroll intent)                                  |
| [React Bits](https://reactbits.dev/)                                   | `ScrollFloat` headings and `BlurText` descriptions (copied source)                 |
| [Lucide React](https://lucide.dev/)                                    | Functional icons                                                                   |
| [next/font](https://nextjs.org/docs/app/api-reference/components/font) | Self-hosted Instrument Sans (roman + italic), Geist Mono and JB Dot (display only) |
| [Biome](https://biomejs.dev/)                                          | Linting and formatting                                                             |
| [pnpm](https://pnpm.io/)                                               | Package management                                                                 |
| [Vercel](https://vercel.com/)                                          | Deployment and image optimization                                                  |

## Project Structure

```text
portfolio/
├── app/
│   ├── [lang]/
│   │   ├── layout.tsx        # Root layout, localized metadata and JSON-LD
│   │   └── page.tsx          # Localized single-page composition
│   ├── assets/               # Optimized source images (portrait + projects)
│   ├── global-not-found.tsx  # Custom bilingual 404
│   ├── globals.css           # Design tokens, motion system and layout styles
│   ├── manifest.ts           # Web app manifest
│   ├── robots.ts             # robots.txt
│   └── sitemap.ts            # Localized sitemap with hreflang alternates
├── components/               # Server sections + small client islands
├── lib/                      # Site constants, fonts, motion preference, helpers
├── locales/                  # it.json + en.json dictionaries and types
├── public/                   # CV, icons, OG images, schema portrait
├── next.config.ts
├── biome.json
└── package.json
```

## Getting Started

Requirements: Node.js 20.9+, pnpm and Git.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000/it](http://localhost:3000/it). If port 3000 is busy:

```bash
pnpm dev --port 3001
```

Then open [http://localhost:3001/it](http://localhost:3001/it) (English: `/en`; `/` redirects to `/it`).

## Scripts

| Command       | Description                              |
| ------------- | ---------------------------------------- |
| `pnpm dev`    | Start the development server (Turbopack) |
| `pnpm build`  | Create a production build                |
| `pnpm start`  | Serve the production build               |
| `pnpm lint`   | Run Biome checks                         |
| `pnpm format` | Format source files with Biome           |

## Content & Localization

- All copy lives in `locales/it.json` and `locales/en.json`; `en.json` defines the `Translations` shape.
- Routes are statically generated by `generateStaticParams` in `app/[lang]/layout.tsx`; `/` permanently redirects to `/it`.
- The contact form opens the visitor's email client with a pre-filled message (`mailto:`); the direct email address remains visible as a fallback.

## Motion Preference

A tiny inline script sets `data-motion="on|off"` on `<html>` before first paint:

1. saved preference in `localStorage["jb-motion-v2"]`, if present;
2. otherwise the OS `prefers-reduced-motion` setting;
3. otherwise animations on.

The header **Animazioni / Motion** toggle updates the attribute, persists the choice and syncs Motion islands through `MotionConfig`. When off, CSS animations and transitions are disabled globally and interactive islands switch to instant transitions while content stays fully visible.

## Deployment

The project is ready for Vercel: import the repository, keep the default Next.js build settings and connect the domain. No environment variables are required.

- Production branch: `main`
- Local pre-redesign backups: branch `backup/pre-redesign-2026-12-16`, tag `pre-redesign-backup-2026-12-16`
- Redesign work: branch `redesign/editorial-tech`

## Contact

- **Portfolio:** [jasonbini.dev](https://www.jasonbini.dev)
- **GitHub:** [@xBh4ne](https://github.com/xBh4ne)
- **LinkedIn:** [linkedin.com/in/jasonbini](https://linkedin.com/in/jasonbini)
- **Email:** [jasonbini@tuta.io](mailto:jasonbini@tuta.io)

## 3D hero asset

The hero laptop is a ready-made CC0 model, ["Laptop" by tevy](https://tevy.dev/models/laptop) (CC0 1.0), loaded locally from `public/models/hero-laptop.glb` (LOD1). The static fallback in `public/images/hero-laptop-fallback.webp` is a render of the same scene.

## Tech stack visuals

The reference images in `public/images/stack/` are locally generated code/UI screenshots (WebP) used to illustrate each technology in the Tech Stack inspector.

## Fonts

- **Instrument Sans** and **Geist Mono**: Google Fonts, SIL Open Font License 1.1, self-hosted via `next/font`.
- **JB Dot** (display only): personal grunge dot-matrix typeface in `public/fonts/JBDot/` (`JBDot-Regular.woff2` / `.ttf`), built on Big Shoulders by Patric King / The Big Shoulders Project Authors (SIL OFL 1.1): instantiated at opsz 72 / wght 800, scaled horizontally 108%, re-rendered through an original ordered-dither halftone treatment on a 20-unit grid and renamed. 332 glyphs covering Basic Latin, Latin-1, Latin Extended-A, punctuation, accents and full numerals 0–9. Licensed under SIL OFL 1.1 — see `public/fonts/JBDot/OFL.txt` and `FONTLOG.txt`.

## Compliance and accessibility

- Bilingual legal pages: `/it|en/privacy`, `/it|en/cookies`, `/it|en/accessibility`.
- Cookie notice for the two technical localStorage keys only (no profiling or tracking cookies), with a footer "Cookie preferences" control to reopen it.
- `/` negotiates language from `Accept-Language` (Italian for Italian browsers/region, English otherwise) via `proxy.ts`.
- Security headers are configured in `next.config.ts`; WCAG 2.2 AA checks were run with axe-core across home and legal pages.

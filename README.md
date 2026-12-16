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

Personal portfolio of **Jason Bini**, Junior Fullstack Web Developer based in Tolentino (MC), Italy. A dark editorial-tech single page with bilingual static routes, scroll-driven CSS motion, React interactions and a persistent motion switch.

**Live website:** [www.jasonbini.dev](https://www.jasonbini.dev)

---

## Highlights

- **Dark editorial-tech design** — warm off-white type on near-black, amber accents, oversized Instrument Sans headlines, Instrument Serif italics, Geist Mono labels and Silkscreen pixel details.
- **Bilingual static routes** — `/it` (default) and `/en`, fully rendered on the server with localized metadata, `hreflang`, canonical URLs, sitemap alternates and JSON-LD.
- **Motion with an off switch** — Motion (formerly Framer Motion) for interactive islands, native CSS and scroll-driven animations for reveals, and a header toggle that turns every non-essential animation off (persisted in `localStorage`). `prefers-reduced-motion` is respected by default.
- **Mobile-first performance** — Server Components by default, lazy-loaded Motion features, self-hosted subset fonts, AVIF/WebP responsive images and no smooth-scroll hijacking. Production build audited with Lighthouse: **100 Performance / 100 Accessibility / 100 Best Practices / 100 SEO** on mobile and desktop (local throttled audit, December 2026).
- **Accessible interactions** — keyboard-accessible project carousel, focus-trapped full-screen menu, visible focus rings, skip link, native form validation, custom 404 page.
- **SEO complete** — localized Open Graph/Twitter images, favicons, web manifest, `robots.txt`, localized sitemap and structured data (`Person`, `WebSite`, `ProfilePage`).

## Tech Stack

| Technology                                                             | Purpose                                                               |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| [Next.js 16](https://nextjs.org/) (App Router, Turbopack)              | Application framework                                                 |
| [React 19](https://react.dev/) + React Compiler                        | UI and rendering                                                      |
| [TypeScript](https://www.typescriptlang.org/)                          | Type safety                                                           |
| [Tailwind CSS 4](https://tailwindcss.com/) + CSS variables             | Layout and styling                                                    |
| [Motion 15](https://motion.dev/) (`LazyMotion` + `m`)                  | React and gesture animations                                          |
| CSS scroll-driven animations + transitions                             | Zero-JS reveals and micro-interactions                                |
| [Lucide React](https://lucide.dev/)                                    | UI icons                                                              |
| [next/font](https://nextjs.org/docs/app/api-reference/components/font) | Self-hosted Instrument Sans, Instrument Serif, Geist Mono, Silkscreen |
| [Biome](https://biomejs.dev/)                                          | Linting and formatting                                                |
| [pnpm](https://pnpm.io/)                                               | Package management                                                    |
| [Vercel](https://vercel.com/)                                          | Deployment and image optimization                                     |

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
├── components/               # Server sections + client islands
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

- All copy lives in `locales/it.json` and `locales/en.json`.
- `locales/en.json` defines the `Translations` shape; the Italian file is checked against it at the type level via the shared dictionary getter.
- Routes are statically generated by `generateStaticParams` in `app/[lang]/layout.tsx`; `/` permanently redirects to `/it`.
- The contact form opens the visitor's email client with a pre-filled message (`mailto:`); the direct email address remains visible as a fallback.

## Motion Preference

A tiny inline script sets `data-motion="on|off"` on `<html>` before first paint:

1. saved preference in `localStorage["jb-motion"]`, if present;
2. otherwise the OS `prefers-reduced-motion` setting;
3. otherwise animations on.

The header **Motion / Animazioni** toggle updates the attribute, persists the choice and syncs every Motion island through `MotionConfig`. When off, CSS animations and transitions are disabled globally and interactive islands switch to instant transitions while content stays fully visible.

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

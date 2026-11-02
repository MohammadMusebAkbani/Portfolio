# Mohammad Museb Akbani — Portfolio

Personal portfolio for a React Native & Full-Stack Developer. Built with Next.js (App Router), TypeScript (strict), Tailwind CSS 4, Motion and Lucide. Every page is statically generated; there is no backend.

## Requirements

- Node.js **20.9+** (developed on Node 22)
- npm 10+

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Quality checks:

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint (next/core-web-vitals + typescript)
npm run build        # production build
npm run check        # all three in sequence
npm start            # serve the production build
```

## Editing content

All content lives in typed data files — no UI changes needed.

| File | What it controls |
| --- | --- |
| `src/data/profile.ts` | Name, title, hero copy, about text, **contact links** (email, phone, LinkedIn, GitHub, Upwork, résumé), availability toggle, SEO text |
| `src/data/projects.ts` | Project cards and case studies |
| `src/data/experience.ts` | Employment timeline |
| `src/data/skills.ts` | Expertise categories and "currently learning" list |

Rules built into the UI:

- An empty string / empty array / `undefined` field is **hidden** on the site (e.g. GitHub and Upwork stay hidden until a URL is added).
- `published: false` hides a project or experience entry everywhere.
- Project `contributions` = confirmed personal work. `productFeatures` = what the product does, shown under a separate "Product capabilities" heading so it is never read as personal work.

### Adding screenshots

1. Put approved images in `public/images/projects/<slug>/` (e.g. `public/images/projects/mudu/01.png`).
2. Add them to that project's `screenshots` array with `src`, `alt`, `width`, `height`.

The first screenshot replaces the illustrated cover on the card and case study; all of them appear in the case-study gallery. Without screenshots, an abstract wireframe illustration is shown (no fake data).

### Social image & favicon

- `src/app/opengraph-image.tsx` generates a placeholder 1200×630 share image. To use a custom one, add `src/app/opengraph-image.png` and delete the `.tsx` file.
- `src/app/icon.svg` is the favicon.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repo. Framework preset: **Next.js** (auto-detected). No build settings to change.
3. Deploy. The site is live at `https://<project-name>.vercel.app`.

Canonical URLs, sitemap, robots and Open Graph use, in order:

1. `NEXT_PUBLIC_SITE_URL` if set
2. Vercel's production URL (automatic)
3. `http://localhost:3000` locally

No guessed domain is hardcoded. When a custom domain is purchased: add it under **Project → Settings → Domains**, then set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` under **Settings → Environment Variables** and redeploy. See `.env.example`.

## Project structure

```
src/
  app/
    layout.tsx               fonts, metadata, JSON-LD, nav/footer shell
    page.tsx                 home page (section composition only)
    globals.css              design tokens (@theme) + base styles
    projects/[slug]/page.tsx static case-study pages
    sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
    not-found.tsx  error.tsx
  components/
    layout/    Navbar, Footer, PersonJsonLd
    sections/  Hero, FeaturedProjects, Expertise, About, Experience, DevelopmentApproach, Contact
    projects/  ProjectCard, ProjectCover, ProjectDetails
    visuals/   HeroVisual, PhoneFrame, Screens (wireframe illustrations)
    ui/        Button, Badge, Container, SectionHeading, Reveal, CopyButton, CurrentYear, BrandIcons, MotionProvider
  data/        profile.ts, projects.ts, experience.ts, skills.ts
  lib/         utils.ts
  types/       index.ts
public/images/projects/      approved screenshots go here
```

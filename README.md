# Badhon Pain — Portfolio

A dark-first, single-page personal portfolio for Badhon Pain, built with Next.js App Router. It presents verified projects, academic background, skills, engineering journey, and contact information.

## Tech stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Motion:** Motion (`motion/react`) for subtle UI animations
- **Tooling:** ESLint, Prettier, TypeScript

See `package.json` for the exact installed versions and scripts.

## Project structure

```text
src/
  app/                 # App Router routes, layout, metadata routes
  components/          # UI, layout, section, and feature components
  data/                # Typed content/config (site, contact, projects, etc.)
  lib/                 # Small shared utilities
public/                # Static assets (images/icons)
requirements/          # Product/implementation requirements
```

## Local development

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev          # Start development server
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript checks (tsc --noEmit)
npm run format       # Format with Prettier
npm run format:check # Check formatting
npm run build        # Create production build
npm run start        # Start production server
```

## Environment variables

Copy `.env.example` to `.env.local` and set values as needed.

| Variable               | Required                   | Description                                                                                                                         |
| ---------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Recommended for production | Canonical site URL used for metadata base, Open Graph URLs, sitemap, and robots sitemap URL. Example: `https://your-domain.example` |

No secrets are required for the current static portfolio. Do not commit `.env.local` or real secrets.

## SEO and metadata

- Global metadata is configured in `src/app/layout.tsx` (title template, description, canonical/metadata base, Open Graph, Twitter card, robots).
- `src/app/sitemap.ts` generates `sitemap.xml` for the public homepage.
- `src/app/robots.ts` generates `robots.txt` and references the sitemap.
- `src/app/opengraph-image.tsx` and `src/app/twitter-image.tsx` generate social preview images.
- JSON-LD (`Person`, `WebSite`) is included in the root layout using verified information only.

Set `NEXT_PUBLIC_SITE_URL` to the verified production domain before deployment so canonical/sitemap/OG URLs are correct.

## Deployment (Vercel)

1. Set `NEXT_PUBLIC_SITE_URL` to the verified production URL.
2. Build command: `npm run build`
3. Install command: `npm install` (default)
4. Output: Next.js default (no custom static export)

No local-only paths or server secrets are required. Verify the deployed canonical URL, sitemap, robots, and social preview after deployment.

## Content integrity

Do not invent personal details, employment history, awards, metrics, testimonials, or project claims. Use verified information only.

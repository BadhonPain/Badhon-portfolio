# 02 — Architecture and Engineering Decisions

## 1. Framework

Use the existing Next.js App Router project under `src/app`. Confirm the installed Next.js version before using version-specific APIs.

## 2. Rendering

- Server Components by default.
- Client Components only for actual interactivity (menus, filters, terminal, form state, animation wrappers where needed).
- Prefer static generation for portfolio and project content.
- Do not introduce dynamic rendering without a clear requirement.

## 3. Proposed structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── resume/
│   │   └── page.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   ├── sections/
│   ├── projects/
│   ├── terminal/
│   ├── ui/
│   └── forms/
├── data/
│   ├── projects.ts
│   ├── skills.ts
│   ├── achievements.ts
│   └── navigation.ts
├── lib/
├── hooks/
└── types/
```

Create directories only when a feature needs them. Do not create empty scaffolding for every future feature.

## 4. Content model

Keep editable portfolio content in typed data modules where practical. Project records should support:

- `slug`
- `title`
- `summary`
- `description`
- `status` (only if meaningful and accurate)
- `technologies`
- `repositoryUrl` (optional)
- `liveUrl` (optional)
- `image` (optional)
- `roleOrContribution`
- `problem`
- `approach`
- `keyFeatures`
- `technicalDecisions`
- `challengesAndLearnings`

Do not fill unknown fields with invented claims. Omit them or use an explicit TODO during development.

## 5. Images and assets

- Store owned/local assets in `public/`.
- Use optimized image handling.
- Do not use images without appropriate usage rights.
- Avoid remote image dependencies for essential UI.
- Provide meaningful alt text.
- Do not use generated imagery as a substitute for real project screenshots when authenticity matters.

## 6. Forms

Initial contact form may use a simple approved form provider or a server-side route only after provider and environment requirements are decided. Do not pretend a form sends messages before integration is implemented and tested. Validate with Zod and provide accessible states.

## 7. Dependencies

Inspect `package.json` before importing packages. Do not install duplicate or overlapping libraries. Ask before adding major dependencies. Prefer native platform features when sufficient.

## 8. SEO

- Unique title and description.
- Canonical URL after domain is chosen.
- Open Graph and social preview metadata.
- Sitemap and robots metadata.
- Descriptive page headings.
- Structured data only when accurate and justified.

## 9. Error and not-found behavior

Provide a deliberate not-found page for invalid project slugs. Avoid exposing stack traces or internal errors to visitors.

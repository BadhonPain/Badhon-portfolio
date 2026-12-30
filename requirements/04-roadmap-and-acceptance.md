# 04 — Roadmap and Acceptance Gates

Build one phase at a time. Do not start the next phase until the current phase is reviewed and accepted.

## Phase 0 — Repository audit and baseline

- Inspect package.json, scripts, installed dependencies, and current generated files.
- Confirm development server, lint, typecheck, and production build.
- Record actual framework/library versions.
- Confirm Git remote, branch, ignore rules, and repository cleanliness.
  **Gate:** Baseline works and actual environment is documented.

## Phase 1 — Design foundation

- Define CSS variables/design tokens.
- Set up typography using next/font where appropriate.
- Establish container, spacing, surface, border, and focus styles.
- Create a small set of foundational UI primitives only as needed.
  **Gate:** Tokens are consistent, contrast is checked, and a responsive sample layout works.

## Phase 2 — Global shell

- Root layout and metadata.
- Header/navigation.
- Footer.
- Mobile navigation.
- Responsive container.
  **Gate:** Keyboard and mobile navigation work; no layout overflow.

## Phase 3 — Hero and About

- Hero section and primary actions.
- About section.
- Approved personal copy.
  **Gate:** Content is accurate and visual hierarchy works at mobile and desktop widths.

## Phase 4 — Project showcase and case studies

- Typed project content model.
- Featured project cards.
- Project detail route.
- Not-found handling.
  **Gate:** All content and links verified; project pages work for valid and invalid slugs.

## Phase 5 — Technical identity

- Skills.
- Problem-solving profiles.
- Learning lab.
- Experience/achievements if verified.
  **Gate:** No unsupported proficiency or achievement claims.

## Phase 6 — Interactive enhancement

- Terminal interaction if it adds value.
- Motion and micro-interactions.
- Reduced-motion behavior.
  **Gate:** No interaction is decorative-only; keyboard and reduced-motion behavior pass.

## Phase 7 — Contact, resume, and SEO

- Resume asset and route/link.
- Contact links/form integration.
- Metadata, Open Graph, sitemap, robots.
  **Gate:** All links work; form delivery is proven if a form exists.

## Phase 8 — QA and release

- Responsive checks.
- Accessibility review.
- Browser testing.
- Performance and image optimization.
- Production build.
- Deployment and domain configuration.
  **Gate:** Release checklist passes and known limitations are documented.

## Definition of done for every feature

- Requirements reviewed.
- Scope limited to one feature.
- Responsive behavior implemented.
- Accessibility states implemented.
- No TypeScript or lint errors introduced.
- Relevant tests/checks run.
- No console errors in the tested flow.
- No broken links or inert controls.
- Code reviewed for unnecessary complexity.
- Feature branch pushed and PR opened.
- PR description includes summary, screenshots when visual, tests, and limitations.
- Owner accepts before merge.

## Release quality targets

Use Lighthouse as a measurement tool, not a guarantee:

- Performance: aim for 90+
- Accessibility: aim for 95+
- Best Practices: aim for 95+
- SEO: aim for 95+
  Measure production deployment on representative mobile and desktop pages. Fix real issues rather than gaming scores.

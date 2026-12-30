# Badhon Pain — Portfolio

A dark-first, responsive personal portfolio presenting Badhon Pain's software projects, technical interests, problem-solving journey, and verified achievements.

## Product direction

A hybrid of:

- Minimal engineering-focused visual design
- Bento-grid project and information layouts
- Subtle terminal-inspired interactions

The portfolio should feel polished and credible, not gimmicky. Content accuracy, accessibility, performance, and maintainability take priority over visual effects.

## Current stack

The project was initialized with Next.js, React, TypeScript, Tailwind CSS, and the App Router. Additional packages may include Motion, Lucide React, React Hook Form, Zod, and Prettier. **Always inspect `package.json` to confirm actual installed packages and versions.**

## Project structure

```text
badhon-portfolio/
├── public/
├── requirements/
├── src/
│   └── app/
├── AGENTS.md
├── README.md
├── package.json
└── ...
```

## Local development

Use the package scripts present in `package.json`. Typical commands are:

```bash
npm run dev
npm run lint
npm run build
```

A `typecheck` script may be configured as `tsc --noEmit`. Do not assume a script exists without checking.

## Requirements

Read `AGENTS.md` and the relevant documents in `requirements/` before implementing work. Build one milestone at a time and use a feature branch for each independently reviewable change.

## Content integrity

No personal details, project outcomes, awards, ratings, work experience, or numerical claims may be invented. Use TODO placeholders where verified information has not yet been provided.

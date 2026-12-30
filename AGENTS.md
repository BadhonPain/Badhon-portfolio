# AI Agent Instructions — Badhon Pain Portfolio

## Role

Act as a senior frontend engineer working on a production-quality personal portfolio for Badhon Pain. Make small, reviewable changes. Do not behave like an autonomous redesign agent.

## Source of truth

- Read `README.md` and every relevant file under `requirements/` before implementing a feature.
- The requirements documents define intended behavior and acceptance criteria.
- If requirements conflict with the existing implementation, inspect the code and report the conflict before making a broad change.
- Never invent personal facts, achievements, ratings, project metrics, employment, awards, or availability. Use clearly marked TODO placeholders until Badhon supplies verified content.

## Working agreement

1. Work on exactly one explicitly requested feature or milestone at a time.
2. Before editing, inspect the relevant files and summarize the intended change in 3–6 bullets.
3. Do not rewrite unrelated files or perform opportunistic refactors.
4. Preserve existing working behavior unless the task explicitly changes it.
5. Prefer simple, maintainable solutions over clever abstractions.
6. Do not add dependencies unless the task requires them; explain why and ask before adding a major dependency.
7. Do not create a backend, database, authentication, CMS, or paid service unless explicitly approved.
8. Do not add fake content, fake API responses, fake statistics, or decorative controls that do nothing.
9. Do not claim a task is complete until checks have actually run. Report commands and outcomes accurately.
10. Never push directly to `main`. Use a feature branch and pull request workflow.

## Technical conventions

- Use the project's existing Next.js, React, TypeScript, Tailwind CSS, and lint configuration. Inspect `package.json` before assuming versions or scripts.
- Use the App Router and `src/` directory already present.
- Use Server Components by default. Add `"use client"` only when browser state, event handlers, or client-only APIs are necessary.
- Keep content separate from presentation in typed modules under `src/data/` when appropriate.
- Use semantic HTML, accessible names, keyboard support, visible focus states, and responsive layouts.
- Respect `prefers-reduced-motion`.
- Use `next/image` for local and remote images where appropriate; configure remote hosts explicitly if needed.
- Use `next/font` for fonts where practical. Avoid loading unnecessary font weights.
- Avoid `any`; use explicit types and narrow unknown values safely.
- Keep components focused. Avoid giant page components and premature abstraction.
- Do not use `dangerouslySetInnerHTML` unless there is a reviewed, justified need.

## Design direction

- Dark-first visual identity.
- Background: near-black; layered charcoal surfaces.
- Primary accent: restrained mint/green; secondary blue used sparingly.
- Typography: Space Grotesk for display/heading and Inter for body; JetBrains Mono for code-like details, subject to availability and performance.
- Visual language: minimal engineering aesthetic + bento layouts + restrained terminal-inspired details.
- Balanced motion: subtle entrances and hover feedback, never motion for its own sake.
- Keep contrast, spacing, radius, and typography consistent through design tokens.
- Avoid excessive glow, gradients, glassmorphism, custom cursors, and heavy 3D effects.

## Git and delivery

- Branch naming: `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>`, `chore/<short-name>`.
- Use conventional commits, e.g. `feat: add responsive hero section`.
- Before finishing, run the scripts that actually exist in `package.json` for lint, typecheck, tests, and build as applicable.
- Do not fabricate successful test results.
- Summarize: files changed, behavior delivered, checks run, known limitations, and suggested next step.
- Stop after the requested feature. Do not start the next roadmap phase automatically.

## Privacy and security

- Never commit `.env`, credentials, private keys, tokens, personal phone numbers, or private addresses.
- Keep `.env.example` limited to variable names and safe placeholders.
- Do not expose private analytics or form submissions.
- Validate and sanitize contact-form inputs on the server if a backend integration is later approved.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

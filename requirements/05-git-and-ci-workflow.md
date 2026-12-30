# 05 — Git and CI Workflow

## Branch protection

- `main` is the stable branch.
- Never push feature work directly to `main`.
- Require pull requests.
- Require CI checks before merge where repository settings allow.
- Prefer squash merge for concise history, unless owner prefers another strategy.

## Branch names

- `feat/<feature>`
- `fix/<issue>`
- `docs/<topic>`
- `chore/<task>`

Examples:

- `feat/design-tokens`
- `feat/responsive-navigation`
- `feat/project-showcase`
- `fix/mobile-menu-focus`
- `docs/project-case-studies`

## Commit messages

Use Conventional Commits:

- `feat: add responsive hero section`
- `fix: correct mobile navigation overflow`
- `style: refine card spacing`
- `docs: document project content model`
- `test: cover project slug lookup`
- `chore: configure continuous integration`

## Feature workflow

1. Pull latest `main`.
2. Create one feature branch.
3. Read the relevant requirement.
4. Implement only that feature.
5. Run available lint, typecheck, test, and build scripts.
6. Review the diff and remove unrelated changes.
7. Commit and push the branch.
8. Open a PR with summary, screenshots for UI changes, checks, and limitations.
9. Review and merge only after checks pass.
10. Delete the feature branch after merge.

## CI

Add GitHub Actions after confirming actual package scripts. At minimum, CI should:

- Check out repository.
- Set up a supported Node version.
- Install using `npm ci`.
- Run lint.
- Run typecheck if script exists.
- Run tests if configured.
- Run production build.

Do not make CI depend on secrets unless a workflow genuinely requires them. Do not store secrets in workflow YAML.

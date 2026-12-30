# 07 — Quality, Security, and Accessibility Checklist

## Quality

- TypeScript strictness retained.
- No avoidable `any`.
- No dead code or unused dependencies.
- No console errors or warnings introduced.
- No broken internal or external links.
- Meaningful empty, loading, and error states.
- No fake buttons or nonfunctional controls.

## Performance

- Optimize images and use responsive image sizes.
- Avoid unnecessary client-side JavaScript.
- Avoid layout shift from images and fonts.
- Lazy-load below-the-fold media where appropriate.
- Avoid heavy animation libraries/features when CSS is sufficient.
- Measure the production build, not just the development server.

## Accessibility

- Semantic landmarks.
- Logical heading hierarchy.
- Keyboard access for every interactive control.
- Visible focus ring.
- Descriptive accessible names.
- Form labels and understandable validation messages.
- Contrast checks.
- Reduced-motion support.
- No color-only status indicators.
- Test zoom and narrow viewport behavior.

## Security and privacy

- Never commit secrets.
- Keep private environment variables server-only.
- Do not expose private contact or account details.
- Validate untrusted form input on the server.
- Avoid unsafe HTML injection.
- Add external link protections when opening new tabs.
- Do not collect analytics or visitor data without an intentional privacy decision.

## Final manual checks

- Chrome desktop and mobile emulation.
- Keyboard-only navigation.
- At least one narrow mobile viewport.
- All project links.
- Resume link.
- Contact flow end-to-end, if implemented.
- Production build and deployment smoke test.

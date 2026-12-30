# 01 — Design System

## 1. Direction

Hybrid: minimal engineering + bento grid + subtle terminal-inspired details. Dark theme is the initial and primary theme. A light theme is not required for the first release.

## 2. Color tokens

Use CSS custom properties in `src/app/globals.css`; component styles should consume tokens rather than scatter raw colors.

| Token                | Initial value | Use                         |
| -------------------- | ------------- | --------------------------- |
| `--background`       | `#0B0D10`     | Page background             |
| `--surface`          | `#11151B`     | Secondary surfaces          |
| `--surface-raised`   | `#151A21`     | Cards and raised panels     |
| `--foreground`       | `#F4F7FA`     | Primary text                |
| `--muted`            | `#929BA8`     | Supporting text             |
| `--border`           | `#252D37`     | Borders and dividers        |
| `--accent`           | `#67E8A5`     | Primary accent              |
| `--accent-secondary` | `#60A5FA`     | Occasional secondary accent |

Check actual contrast ratios before finalizing. Adjust token values if text or controls fail WCAG contrast.

## 3. Typography

- Display/headings: Space Grotesk.
- Body: Inter.
- Code/terminal: JetBrains Mono.
- Prefer `next/font` and load only required weights.
- Establish a responsive type scale using `clamp()` where appropriate.
- Body text should remain comfortable to read; avoid oversized text on narrow screens.

## 4. Layout and spacing

- Use a consistent spacing scale based on 4px increments.
- Center content in a readable max-width container.
- Use responsive grids; do not force desktop bento layouts onto small screens.
- Keep section spacing consistent.
- Use borders and surface contrast before adding shadows.

## 5. Shape and depth

- Cards: consistent medium radius.
- Buttons and inputs: consistent radius and height.
- Borders: subtle and purposeful.
- Shadows: restrained.
- Avoid excessive glow, glassmorphism, and decorative gradients.

## 6. Motion

- Use Motion only where it improves feedback or orientation.
- Prefer short, subtle transitions.
- Avoid scroll-jacking, autoplay-heavy motion, and continuous decorative animation.
- Respect `prefers-reduced-motion`.
- Ensure content remains available if animation does not run.

## 7. Interaction states

Every interactive component must define:

- Default
- Hover (where applicable)
- Focus-visible
- Active/pressed
- Disabled (where applicable)
- Loading and error/success for asynchronous actions

## 8. Responsive behavior

Design and test at minimum:

- 320–375px narrow mobile
- 390–430px mobile
- 768px tablet
- 1024px laptop
- 1440px desktop
- Wide desktop

Avoid horizontal overflow. Navigation, cards, typography, and buttons must adapt naturally.

## 9. Accessibility

- Semantic landmarks and heading order.
- Keyboard-operable navigation and controls.
- Visible focus indicators.
- Descriptive link text.
- Useful alt text; decorative images use empty alt.
- Sufficient contrast.
- Reduced-motion support.
- Do not communicate status using color alone.

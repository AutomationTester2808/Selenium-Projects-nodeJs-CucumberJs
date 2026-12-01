---
paths:
  - "design-system/**/*.{html,css,js}"
  - "images/**/*"
---

# Brand and visual direction

## Colour palette
Use the CSS custom properties in `design-system/design-system.css`, never raw hex values. Components reference the semantic tokens (`--color-*`), not the primitives.

| Role | Token | Value |
|---|---|---|
| Primary (buttons, links, highlights) | `--color-primary` → `--brand-500` | #d14a61 rose |
| Secondary (headings, dark UI, toasts) | `--color-secondary` → `--navy-800` | #102540 navy |
| Accent (premium, active filters, sparkle) | `--color-accent` → `--gold-500` | #c79a3d gold |
| Background | `--color-bg`, `--color-bg-subtle` | white, gray-50 |
| Text | `--color-text`, `--color-heading`, `--color-text-muted` | #111827, navy-800, gray-600 |
| Status | `--color-success`, `--color-danger`, `--color-warning` | green-700, red-600, amber-700 |

## Typography
- Headings: Nunito 800 (`--font-heading`), tight letter-spacing
- Body: Plus Jakarta Sans 400–700 (`--font-sans`)
- Use the type scale tokens (`--text-xs` … `--text-5xl`), not pixel sizes
- Load fonts with the Google Fonts `<link>` shown at the top of `design-system.css`

## Design style
- Soft and friendly: rounded cards (`--radius-2xl`), pill buttons (`--radius-full`), light shadows (`--shadow-xs` … `--shadow-lg`)
- Pink-to-gold gradients only for decorative surfaces (CTA tile, image placeholders)
- Spacing on the 4px scale (`--space-1` … `--space-16`)

## Logo
- Mark: `images/logo/logo-mark.svg`, a pink heart balloon, a gold balloon and a gold sparkle
- Wordmark: "memory" in navy + "makers" in primary pink, Nunito 800, tagline "Creative decor at your doorstep"
- Exports: `logo.png` (light backgrounds), `logo-white.png` (dark backgrounds), `logo-mark-512.png` (app/social icon)
- Do not recolour, stretch or rearrange the mark

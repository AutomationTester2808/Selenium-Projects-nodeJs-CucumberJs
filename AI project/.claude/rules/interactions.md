---
paths:
  - "design-system/**/*.{html,css,js}"
---

# Interaction requirements

- **Responsive** on mobile, tablet and desktop. Breakpoints: 640, 768, 1024 and 1280px, mobile-first. No horizontal page scroll at 360px wide.
- **States**: every interactive element has clear hover, `:focus-visible` (uses `--focus-ring`), active and disabled states. Loading uses `withLoading()` (the `.btn.is-loading` spinner); errors use `.field__error` and `aria-invalid`.
- **Animation**: subtle and purposeful, using the `--duration` / `--duration-slow` and `--ease-*` tokens. `prefers-reduced-motion` turns animations off globally; don't override it.
- **Keyboard and accessibility**: all actions work by keyboard; dialogs are native `<dialog>` opened with `openModal()`; icon-only buttons have `aria-label`; colour contrast meets WCAG AA.
- **Forms**: validate on submit with `novalidate` plus the `setError()` helper. Show a specific message under each invalid field, focus the first invalid field, and clear an error as soon as it's fixed. Phone numbers use `isPhone()` / `PHONE_ERROR` from `data.js` (Belgian mobile format).
- **Feedback**: confirm actions with `toast()` or a `.success-state`, never `alert()`.

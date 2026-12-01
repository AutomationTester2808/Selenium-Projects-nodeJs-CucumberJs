---
paths:
  - "design-system/**/*.{html,css,js}"
---

# Quality checklist

Before finishing any website change, check:
- [ ] Layout works across screen sizes (360px, 768px, 1280px).
- [ ] Typography is readable and consistent (type-scale tokens only).
- [ ] Buttons have clear actions and labels.
- [ ] Images include useful alt text; decorative images use `alt=""`.
- [ ] Navigation and forms work correctly, including keyboard use and error messages.
- [ ] Content does not overlap or overflow.
- [ ] Performance is acceptable: images are compressed and use `loading="lazy"` below the fold.
- [ ] Accessibility basics are covered: focus is visible, contrast meets AA, ARIA labels are present.
- [ ] The design matches the brand personality (`brand.md`).
- [ ] The Playwright tests still pass.

---
paths:
  - "design-system/**/*.{html,js}"
  - "design-system/design-system.css"
---

# Call-to-action section

- The CTA is the `.cta-tile` in `#enquiry`: icon, heading "Plan your event with us", short benefit text, check-list, and a "Get a free quote" button.
- The button opens the enquiry pop-up (`#enquiry-modal`), a native `<dialog>` built from the `.modal` component. Other entry points: the "Plan your event" nav link, "Corporate Enquiries" in the footer, and the `#enquiry` URL hash.
- Enquiry fields: event type, event date, location, number of guests, budget range, services required (one or more), theme/style (optional), name, email, phone/WhatsApp.
- Option lists (`EVENT_TYPES`, `BUDGETS`, `SERVICES`) are arrays in the page script; change them there.
- The form is demo-only: nothing is sent. Keep the "This is a demo form" footnote until a real integration exists (see `technical.md`).
- If you rename the CTA labels, field labels or success heading, update `Playwright-Projects-nodeJs-CucumberJs/tests/pages/MemoryMakersPage.ts`, which locates them by their visible text.

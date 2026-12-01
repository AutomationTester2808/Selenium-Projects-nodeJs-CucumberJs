---
paths:
  - "design-system/**/*.html"
  - "design-system/design-system.css"
---

# Hero section

Required on the home page, directly below the header:
- **Main headline**: one clear promise (current page heading: "Event Decoration by Memory Makers")
- **Supporting text**: who it's for and the key benefit (corporate, community, birthdays; set up at your venue)
- **Call-to-action buttons**: primary "Get a free quote" (opens the enquiry pop-up), secondary "See packages" (scrolls to `#packages`)
- **Relevant visual**: a real event photo from `images/`, with descriptive alt text

Status: not built yet. The home page currently opens with the breadcrumb, page heading and category tiles. When building the hero, keep exactly one `<h1>` on the page; the Playwright test looks it up by name.

---
paths:
  - "design-system/**/*.html"
  - "design-system/design-system.css"
---

# Header component (`.site-header`)

Every page has a sticky header containing:
- **Logo**: `.logo` with the balloon mark image, the two-tone wordmark and the tagline; links to the home page. Below 480px the tagline is hidden so the header fits.
- **Navigation**: `.nav` with occasion links (they filter the package list) plus Cities, FAQ and "Plan your event"
- **Primary call-to-action**: "Plan your event" opens the enquiry pop-up (`data-action="open-enquiry"`)
- **Utility actions**: city picker, search (Ctrl/⌘ + K), call support, cart with count bubble, Sign In
- **Mobile menu**: below 768px the nav collapses behind the menu button (`#menu-btn`, `aria-expanded`). Following a link must close it.

Keep the header markup identical across pages, apart from page-specific links.

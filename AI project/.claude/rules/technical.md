---
paths:
  - "design-system/**/*"
  - "images/**/*"
  - "Playwright-Projects-nodeJs-CucumberJs/**/*"
---

# Technical requirements

- **Framework**: none. Static HTML with vanilla JavaScript; no build step. Pages open directly from disk (`file://`), so use relative paths and no `fetch()` of local files.
- **Styling approach**: plain CSS custom properties in `design-system/design-system.css`, in three layers: primitives → semantic tokens → components (BEM-style `.block__element--modifier`). Page-only tweaks go in the page's `<style>`. No Tailwind or CSS frameworks.
- **Shared JS**: data and helpers (`$`, `$$`, `icon()`, `money()`, `toast()`, `withLoading()`, `openModal()`, `store`) live in `data.js`; page logic lives in an inline `<script>` at the end of each page.
- **Required pages**: `style-guide.html` (home: listing, reviews, enquiry, FAQ) and `product.html` (package detail, `?id=<product id>`)
- **Integrations**: none yet. Booking, enquiry, sign-in (OTP) and cart are demo-only (cart and city are kept in `localStorage`). A real form backend is still to be chosen.
- **SEO requirements**: one `<h1>` per page, descriptive `<title>` and `<meta name="description">`, favicon from `images/logo/logo-mark.svg`, image alt text
- **Analytics**: not decided
- **Deployment platform**: not decided
- **Testing**: Playwright tests in `Playwright-Projects-nodeJs-CucumberJs/` (`npm test` runs every project in `playwright.config.ts`). Run them after changing anything the enquiry flow or page heading depends on.

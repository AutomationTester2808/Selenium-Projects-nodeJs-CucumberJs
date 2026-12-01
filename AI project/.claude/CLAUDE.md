# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Memory Makers website

- Website name: Memory Makers
- Purpose: Events are memories. Call us to make them memorable.
- Target audience: corporate events, community events, birthdays (also anniversaries and baby showers)
- Primary user action: request a free quote (enquiry pop-up) or book a decoration package
- Brand personality: creative decor at your doorstep; warm, celebratory, trustworthy
- Market: Belgium; prices in euros; 14 cities (list in `design-system/data.js`)

## Where things are
- `design-system/`: the website (static HTML, CSS and JS)
- `images/`: product, category and logo images
- `Playwright-Projects-nodeJs-CucumberJs/`: Playwright UI + API tests for the site
- `Selenium-Projects-nodeJs-CucumberJs/`: the older Selenium project, kept for reference. Don't change it.

## Commands
The site has no build, lint or dev server: open `design-system/style-guide.html` in a browser. All commands run in `Playwright-Projects-nodeJs-CucumberJs/` (full list in its README):
- `npm test`: all browser projects (chromium, firefox, webkit, mobile)
- `npm run test:chromium`: quick check
- One test by name: `npx playwright test -g "<title text>" --project=chromium`
- `npm run typecheck`: TypeScript check, no tests run
- `npm run report`: HTML report with a screenshot and trace for each failure

The tests need internet access, because the API step POSTs to JSONPlaceholder. Set `BASE_URL`, `API_URL` or `HEADLESS=false` to change the target or show the browser.

## How it fits together
- Each page loads `data.js` with a plain `<script>` tag. It defines globals: the data (`PRODUCTS`, `CATEGORIES`, `CITIES`, ...) and the helpers. The page's own logic is in an inline `<script>` that renders the markup from that data. Nothing is a module or bundled.
- Icons use `icon(id)`, which points to `<symbol id="i-…">` in an SVG sprite inside each page. Each page has its own sprite, and `product.html` has fewer icons, so add a symbol there before you use a new icon on that page.
- Images load by convention (`images/products/<id>.jpg`). A missing file falls back to the category's coloured placeholder.
- Tests open `style-guide.html` from disk (`file://`), using the default in `tests/support/config.ts`. All locators are in the page object `tests/pages/MemoryMakersPage.ts`, so changing visible text in the enquiry flow means updating that file (see `workflows.md`).

## Rules
Detailed rules live in `.claude/rules/`. Most only load when you work on matching files:
- `brand.md`: colours, fonts, logo, design style
- `components/`: one rule per page section (header, hero, main content, CTA, footer)
- `interactions.md`: responsiveness, states, animation, accessibility, forms
- `content.md`: copy, labels, contact details, images
- `technical.md`: stack, pages, integrations, SEO, deployment
- `quality-checklist.md`: checks to run before finishing any website change
- `workflows.md`: step-by-step procedures for common tasks (always loaded)

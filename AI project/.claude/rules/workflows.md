# Workflows

Step-by-step procedures for common tasks in this project. Loaded in every session.

## Any website change
1. Read the rules for the area you're changing (`brand.md`, `components/*`, `interactions.md`, `content.md`).
2. Make the change with existing tokens, components and helpers before adding new ones.
3. Check it visually at 390px (phone) and 1280px (desktop): no overflow, nothing cut off, states look right.
4. Run the Playwright tests (see "Run the tests").
5. Go through `quality-checklist.md`.
6. Report what changed, what was verified and what wasn't.

## Add or edit a decoration package
1. Edit `PRODUCTS` in `design-system/data.js`: a unique kebab-case `id`, plus `title`, `cat`, `style`, `price`, `mrp`, `rating`, `reviews`, `added` (YYYY-MM-DD), and optionally `badge`/`badgeClass` and `desc`.
2. Use round prices (nearest €10), with `price` below `mrp`.
3. Add photos (see "Add photos"); without them the card shows a coloured placeholder.
4. Check the card in the listing and on `product.html?id=<id>`.

## Add photos
1. Square crop: `images/products/<id>.jpg`. Uncropped: `images/products/full/<id>.jpg`. Category tile: `images/categories/<key>.jpg`.
2. Compress before adding (aim for under 300 KB each).
3. The file name must match the id or key exactly; nothing else needs changing.

## Change the enquiry form or other tested UI
1. Edit the markup and the option arrays (`EVENT_TYPES`, `BUDGETS`, `SERVICES`) in `style-guide.html`.
2. If any visible label, button text or heading changed, update `Playwright-Projects-nodeJs-CucumberJs/tests/pages/MemoryMakersPage.ts` and the test data in `tests/specs/enquiry.spec.ts`.
3. Run the tests.

## Run the tests
Needs Node.js 18 or later. In `Playwright-Projects-nodeJs-CucumberJs/`:
- First time: `npm install`, then `npm run install:browsers`
- All browsers: `npm test` (runs every project in `playwright.config.ts`)
- Quick check: `npm run test:chromium`
- Type check: `npm run typecheck`
- If a test fails: open the report with `npm run report`. It includes a screenshot and a trace of the failing step. Fix the cause, not the assertion.

## Add a new page or section
1. Copy the header, footer, font links and favicon links from `style-guide.html`, so every page has the same chrome.
2. Build from existing components in `design-system.css`; add a new component there only if it will be reused.
3. Give the page one `<h1>`, a `<title>` and a `<meta name="description">`.
4. Add the page to "Required pages" in `technical.md`.

## Keep the rules current
When a decision changes (colours, prices, labels, stack, structure), update the matching file in `.claude/rules/` in the same task, so future sessions don't follow outdated instructions.

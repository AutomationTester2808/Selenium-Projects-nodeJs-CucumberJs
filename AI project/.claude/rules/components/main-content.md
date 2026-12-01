---
paths:
  - "design-system/**/*.{html,js}"
  - "design-system/design-system.css"
---

# Main content

## Features, services and product details
- Packages, categories and styles are data in `design-system/data.js` (`PRODUCTS`, `CATEGORIES`, `STYLES`). Add or edit them there; the page renders from the data.
- Prices are whole euros, rounded to the nearest €10, and each `price` is below its `mrp`. The "% off" label is calculated, never typed.
- Package cards (`.card`) show image, badge, title, rating, price, old price and discount.
- A package with a photo links to `product.html?id=<id>`; one without opens the quick-view modal.

## Supporting images
- Follow the naming convention in the comment at the top of `data.js` (`images/products/<id>.jpg`, `images/products/full/<id>.jpg`, `images/categories/<key>.jpg`).
- A missing image falls back to the coloured placeholder (`.ph--1` … `.ph--6`). Never show a broken image.

## Testimonials and statistics
- Reviews render into the `.carousel` from the `REVIEWS` array, with arrow buttons that disable at each end.
- Totals (ratings count, package count) are calculated from `PRODUCTS`, not hard-coded.
- Supporting sections: "Before you book" policy, Quick details table, FAQ (`<details class="faq">`).

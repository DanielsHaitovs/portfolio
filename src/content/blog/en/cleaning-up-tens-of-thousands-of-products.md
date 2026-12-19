---
title: "Cleaning up: faster pages and tens of thousands of fixed products"
description: A clean-up of a fashion retailer's Magento 2 store. Tens of thousands of products fixed with scripts and a NestJS service, and pages made faster by dealing with extensions and front-end JavaScript.
date: 2026-12-19
period: Late 2023
tags: Magento 2, NestJS, Performance, Product data, Freelance
---

A fashion retailer in Riga, a freelance client of mine, had two problems in its Magento 2 store that looked unrelated: the pages were slow, and the catalogue was a mess. I cleaned up both, and fixed tens of thousands of products along the way.

## What was wrong

In the catalogue there were five kinds of problem:

- **Duplicates:** the same product in the store more than once.
- **Missing or wrong attributes.**
- **Broken links** between configurable products and their simple products.
- **Wrong categories.**
- **Old products** that had never been disabled.

The pages were slow for two reasons: extensions and front-end JavaScript.

I fixed the products with scripts and CLI commands, and with the NestJS service that [fills the catalogue from the shops' reports](/blog/product-data-from-physical-store-reports).

The rest of this post is how I'd run a clean-up like this, step by step. It's general advice, not a record of every change in the retailer's store.

## 1. Count before you fix

For each kind of problem, write a query that finds it and counts it:

- **Duplicates:** the same barcode, or the same model and colour, under more than one SKU.
- **Attributes:** products with no size, colour or brand, or with values that don't exist as options.
- **Broken links:** configurable products with no simple products under them, and simple products that belong to nothing and are hidden, so no customer can ever reach them.
- **Categories:** products in no category at all, or in a category that doesn't match their type.
- **Old products:** enabled products with no stock and no sales for a long time.

A number per problem tells you where to start, and it shows progress. "Broken links: 4,200, then 310, then 0" is a report a client understands.

## 2. Fix in bulk, in small steps

Tens of thousands of products can't be fixed in the admin, one click at a time. That's work for scripts and command-line tools.

- **Dry run first.** Every script can print what it would change without changing it. Read that list before the real run.
- **Small batches.** A few hundred products at a time, so the script can be stopped and started again and never holds the database for long.
- **Log every change:** which product, which field, the old value and the new one. That log is the undo button.
- **On a copy first,** with a backup taken before the real run.
- **Reindex afterwards, not during.** Put the indexers on schedule while the scripts run, or Magento reindexes after every saved product.
- **Disable before you delete.** A disabled product can come back. For a deleted page that still had visitors, add a redirect.

## 3. Stop the mess where it starts

A clean-up that doesn't change how products come in has to be done again next year.

Bad product data is rarely typed into the admin. It arrives through imports. So the checks belong in the service that brings the products in: no product without its required attributes, no second product for a barcode that already exists, and variants created together with their configurable product so the link can't be forgotten.

## 4. Extensions

Every extension adds something to the pages that matter: blocks on the product page, plugins that run on every request, scripts and styles in the browser.

- **List them all,** with what each one is for and who still uses it.
- **Remove the ones nobody uses.** An extension that is switched off in the settings but still installed can still load code.
- **Measure the rest.** Turn one off on a copy of the store and compare the page. Some cost almost nothing, and one or two cost most of the time.

I wrote more about living with third-party extensions in [another post](/blog/integrating-magento-2-extensions).

## 5. Front-end JavaScript

On a modern store, the server is often not the slow part. The browser is, because of everything it has to download and run before the page reacts.

- **Measure on a phone.** Lighthouse and the browser's performance tools show which scripts block the page and for how long. A fast laptop hides the problem.
- **Third-party scripts first.** Chat widgets, trackers and tags added over the years are often heavier than the store's own code. Remove what nobody looks at and load the rest after the page is usable.
- **Only what the page needs.** Split the code per page, so the home page doesn't download the checkout.
- **Watch the numbers customers feel.** Google's Core Web Vitals measure how fast the main content appears, how fast the page reacts to a tap and whether the layout jumps.

## The checklist

- A query and a count for every kind of product problem.
- Scripts with a dry run, small batches and a log of every change.
- A backup, and a trial on a copy.
- Old products disabled first, with redirects where pages had visitors.
- Checks in the import, so bad data stops coming in.
- Every extension listed, unused ones removed, the rest measured.
- JavaScript measured on a phone, third-party scripts cut down, code split per page.

If your catalogue has grown messy and your pages slow, send me a link and I'll tell you which of the two I'd clean up first.

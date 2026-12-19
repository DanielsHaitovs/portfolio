---
title: "Improving the store's UI for a better customer experience"
description: UI improvements on a fashion retailer's headless Magento 2 store on ScandiPWA, covering the product page, category and filters, search, cart and checkout, and mobile, and what I look for in each of them.
date: 2026-12-19
period: Mid 2024
tags: Magento 2, ScandiPWA, React, UI/UX, Freelance
---

A fashion retailer in Riga, a freelance client of mine, runs a headless Magento 2 store. The front end is ScandiPWA, a React app that talks to Magento through its GraphQL API. So UI work there means React components, not PHP templates.

After [cleaning up the catalogue](/blog/cleaning-up-tens-of-thousands-of-products), my next job there was the store's UI: making shopping easier for its customers. The work covered five parts of the store:

- the product page,
- the category pages and their filters,
- search,
- the cart and the checkout,
- mobile.

Below is what I look for in each of those places. It's general advice for a fashion store, not a list of the changes made in this one.

## 1. The product page

In fashion, the product page has to answer one question before all others: is it there in my size?

- **Sizes you can see at once.** Show every size, and mark the ones that are sold out. Don't hide them. A customer who sees "38: sold out" understands. A customer who doesn't see 38 at all thinks you never had it.
- **A size guide next to the selector,** not at the bottom of the page.
- **A clear message when no size is picked.** "Choose a size" next to the selector works better than a button that does nothing.
- **Photos that carry the product.** Large, easy to swipe on a phone, with zoom.
- **Price and button without scrolling.** On a phone, the price and "Add to cart" should be reachable without a hunt.
- **Delivery and returns near the button.** That's where the doubt is.

## 2. Category pages and filters

A category with 2,000 products is only useful with good filters.

- **The filters people actually use:** size, colour, brand and price.
- **Size means in stock.** Filtering by size 38 should show products that have 38 now, not products that once did.
- **Chosen filters stay visible,** each with its own way to remove it.
- **Filters live in the URL.** Then the back button works, and a filtered page can be shared or bookmarked.
- **A count before applying.** On a phone, a button that says "Show 124 products" tells the customer the filter is worth applying.

## 3. Search

People who search usually know what they want. They are the easiest customers to help and the easiest to lose.

- **Forgive typing.** Typos, missing accents and brand names spelled by ear should still find the product.
- **Suggest while typing:** products, categories and brands.
- **Product codes work.** Someone who saw the item in a shop may search for the code on the label.
- **A useful "nothing found" page,** with similar products or popular categories. A dead end is the worst answer.

## 4. Cart and checkout

Here every extra step costs orders.

- **Fewer fields.** Ask only for what the delivery needs.
- **No forced account.** Let people buy as guests and offer the account afterwards.
- **The full price early.** Delivery cost shown in the cart, not on the last step.
- **Errors next to the field,** in plain words, without clearing what was already typed.
- **The right keyboard on a phone.** A number pad for the phone number, the email keyboard for the email, and autofill allowed everywhere.
- **A cart that remembers.** Someone who comes back tomorrow should find it as they left it.

## 5. Mobile

For most fashion stores, more visits come from phones than from computers. Mobile is the main version of the store.

- **Tap targets you can hit.** Size buttons and filters big enough for a thumb, with space between them.
- **The main button within reach.** A bar with "Add to cart" that stays at the bottom of the screen saves scrolling back up.
- **Nothing jumps.** Reserve space for images and banners, so the page doesn't shift while it loads and the tap lands where it was aimed.
- **Test on a real phone,** on mobile data. A simulator on a fast laptop is not the same.

## Measure before and after

A UI change is a guess until the numbers confirm it. Before changing anything, write down how many visitors add a product to the cart, how many of them start the checkout, how many finish it, and how often a search ends with nothing found. Look at the same numbers a few weeks after the change.

## The checklist

- Every size visible, sold-out ones marked, a size guide next to the selector.
- Filters for size, colour, brand and price, kept in the URL.
- Search that forgives typos and finds product codes.
- A short checkout with guest orders and the full price shown early.
- Buttons made for thumbs, and a page that doesn't jump.
- The same numbers written down before and after.

If customers leave your store between the product page and the payment, send me a link and I'll tell you where I think you lose them.

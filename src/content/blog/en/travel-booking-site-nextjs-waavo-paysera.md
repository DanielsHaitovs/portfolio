---
title: "A travel booking site on Next.js with Waavo and Paysera"
description: Building a travel booking startup's site on Next.js, from search and filters to a paid booking, with the Waavo travel inventory API, Paysera payments, Google Search Console and Google Analytics.
date: 2026-12-19
period: 2025
tags: Next.js, React, TypeScript, Waavo API, Paysera, Payments, Google Search Console, Google Analytics, SEO
---

In 2025 I built a booking platform for a travel startup in Riga, end to end, on Next.js. Visitors search and filter travel packages, pick one and pay, in one flow. Packages, prices and availability come from the Waavo travel inventory API, payments go through Paysera, and the site is set up with Google Search Console and Google Analytics.

A travel site is harder than a normal shop in one way: the shelf moves. A price or a free seat that was true a minute ago may not be true now. This post walks through the parts of such a site and what each one has to get right.

## 1. Search that lives in the URL

Destination, dates, number of travellers and every filter are part of the page address. I used `nuqs` for this, a small library that keeps React state and URL parameters in sync, with types.

That one decision gives a lot:

- **Results can be shared.** Send the link, and the other person sees the same search.
- **Back and forward work**, and a refresh keeps the filters.
- **The server can render the results.** The first page of results is built on the server from the URL, so the visitor sees packages straight away and so does Google.

## 2. Live inventory without a slow site

Every search asks the inventory API for what's available right now. Two rules keep that fast and honest:

- **Cache what doesn't move, never what does.** Descriptions, photos and hotel details can be cached for hours. Prices and availability can't.
- **Check again before taking money.** Between the results page and the payment, the price may have changed or the last place may be gone. Ask the API once more at the booking step, and tell the customer plainly if something changed.

In the browser, TanStack Query fetches and refreshes the data when a filter changes. It can keep the previous results on screen while the new ones load, so the page doesn't jump on every click.

## 3. From booking to payment and back

The riskiest minute on a booking site is the one between "Book" and "Paid". The order of steps matters:

1. **Create the booking** in your own system as "waiting for payment", with the price that was just confirmed.
2. **Send the customer to Paysera** to pay.
3. **Wait for Paysera's callback.** Paysera calls your server with a signed message when the payment is done. Verify the signature, and treat only that message as proof of payment.
4. **Confirm the booking** with the inventory provider, and email the customer.

Two things go wrong here on many sites:

- **Trusting the return page.** The customer coming back to a "thank you" page proves nothing. People close the tab, lose signal or never come back. Paysera's own documentation says not to rely on it. The callback is the truth.
- **No plan for a payment without a booking.** If the payment succeeds and the booking then fails, someone has to know within minutes. That case needs an alert and a clear rule: book an alternative or refund.

The callback can also arrive twice, so handling it must be safe to repeat.

## 4. Built to be found

A travel startup lives on search traffic, so SEO was part of the build and not a task for later:

- **Server-side rendering** for search results and package pages, so the content is in the HTML.
- **A page worth landing on** for each destination, with its own title, description and address.
- **Core Web Vitals.** Travel pages are full of large photos. Right-sized images, lazy loading below the first screen and reserved space for every image keep the page fast and stop it from jumping.
- **A sitemap** that lists what should be indexed, and leaves out the endless filter combinations.

## 5. Search Console and Analytics from day one

- **Google Search Console** shows which pages Google has indexed, which searches bring people in and where pages have problems. Submit the sitemap there on launch day.
- **Google Analytics** measures the funnel as events: search, package viewed, booking started, payment started, booking paid. The step where most people leave is the next thing to improve.

Without both, a new site is guessing.

## The checklist

- Search and filters in the URL, with the first results rendered on the server.
- Static content cached, prices and availability always fresh.
- Price and availability checked again right before payment.
- Booking confirmed by the payment callback, never by the return page.
- An alert and a rule for a payment that ends without a booking.
- Server-rendered pages, fast images and a clean sitemap.
- Search Console and Analytics events live at launch.

If you're building a booking flow on top of someone else's inventory and a payment provider, send me where it gets stuck and I'll tell you how I'd wire it.

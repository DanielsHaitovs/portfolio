---
title: "Where I started: testing big Magento stores"
description: How I began in 2019 as a QA engineer on large Magento projects such as Technodome and Champion, taught myself Magento 2 by redoing the team's real tickets, and what I still do from those years.
date: 2026-12-19
period: 2019–2021
tags: Career, QA, Magento 2, Testing, E-commerce
---

I didn't start as a developer. In 2019 I joined a large e-commerce agency in Riga as a QA engineer, testing big Magento stores such as Technodome and Champion. Today I lead the architecture of a headless Magento store, and this is where that began.

## The whole store, every flow

My job was to test the entire website and every flow through it, from the CMS to the checkout. Part of that was manual testing and part was automation.

That's where I learned the standard QA procedures, and how to debug: how to get from "something is wrong" to the step that causes it.

On a store, a flow is everything a customer goes through to get one thing done. Each step can work on its own and the chain can still break. Testing every flow means walking through all of these, on every release:

- **Content.** CMS pages, banners and menus show the right thing in every store and language.
- **Finding a product.** Categories, filters and search.
- **The product page.** Options, prices, stock and images.
- **The cart.** Quantities, discount codes and totals.
- **The checkout.** As a guest and logged in, with each shipping method and each payment method.
- **After the order.** The confirmation email, and the order in the customer's account and in the admin.

And then the same again on a phone, a tablet and each browser the customers use.

## The tools

These were my daily tools:

- **Jira** for tickets and bug reports.
- **BrowserStack** for checking the store on real browsers and devices.
- **Postman** for testing endpoints directly, without the storefront in between.
- **Selenium** for automated tests that click through the store in a browser.
- **Docker** for running a project on my own machine.

## Learning Magento 2 from real tickets

Testing showed me what a store does. I wanted to know how it's built. So in my spare time I learned Magento 2: the documentation, a lot of practice, and one more thing. I took actual tickets that the development team had already developed, and tried to develop them myself.

A finished ticket is a good exercise. The task is real, it belongs to a real store, and you already know it can be done.

In 2021 that paid off. I moved into development and started building Magento 2 stores myself.

## What I still do from those years

Four things from QA are still part of how I work as a developer:

- **Automation.** Checks that have to pass every time are written as automated tests.
- **Manual testing.** I still go through what I build by hand, the way a customer would.
- **Responsive design testing.** Different screen sizes and devices, before it ships.
- **Endpoint testing.** I test an API directly, not only through the page that uses it.

That matters even more now that AI writes part of the code. Nothing I ship goes out without my own review and tests.

If your store breaks in ways nobody can explain, send me what's happening and I'll tell you where I'd look first.

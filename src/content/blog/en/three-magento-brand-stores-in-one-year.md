---
title: "Three Magento brand stores in one year: B&B Italia, Scarpe&Scarpe and Aspesi"
description: Looking back on a year of delivering three Magento 2 stores for Italian brands: multi-store setups, several themes, custom modules and what made it possible to ship them all.
date: 2026-12-19
period: Late 2021
tags: Magento 2, Multi-store, E-commerce, PHP, Knockout.js
---

My first year as a Magento developer, at an agency in Riga, ended with three brand stores delivered: **B&B Italia**, the Italian furniture and design brand, **Scarpe&Scarpe**, the Italian shoe retailer, and **Aspesi**, the Italian fashion house. Three brands, three very different catalogues, all on Magento 2, in one year.

## What the work was

I worked full stack on all three: front end, back end and integrations. The stores ran on multi-store setups with several themes, so one codebase served different countries, languages and looks. The work was:

- **Custom modules** for what the brands needed and Magento didn't do.
- **Admin extensions**, so the brands' teams could manage the store themselves without asking a developer.
- **Customising existing modules and extensions** from Mageplaza, Amasty, Google and others, so they supported each client's needs.
- **Themes** built with Magento's own front-end stack: LESS for styles, Knockout.js and jQuery for the interactive parts.

## Why three brands at once is a different job

Building one store teaches you Magento. Building three in a year teaches you to work so the next store is faster than the last:

- **Reuse what's the same, separate what's different.** Each brand looks different, but a lot of the logic underneath is the same. Code that belongs to one brand stays in that brand's module or theme, and nothing brand-specific leaks into shared code.
- **Configuration before code.** Magento can do a lot through settings at the right scope: per website, per store view. Before writing a module, check whether the admin already does it.
- **Same checklist every time.** Product page, cart, checkout, emails, every store view, every currency.

## What changed for me

That year moved me from testing other people's work to delivering stores myself, and it gave me the foundation I still use: how Magento is put together, how brands think about their store, and how to ship on a deadline without cutting the parts customers notice.

In 2022 I moved on to the systems behind stores: the services and integrations that move orders and stock, at a Dutch manufacturer selling across Europe.

If you're planning a Magento store for one brand or several, send me what you have in mind and I'll tell you how I'd set it up.

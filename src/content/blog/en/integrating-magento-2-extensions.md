---
title: "Mageplaza, Amasty and Google extensions in Magento 2: how to add them without regrets"
description: What I learned integrating third-party Magento 2 extensions into brand stores: checking them before install, adapting them without touching vendor code, and keeping upgrades safe.
date: 2026-12-19
period: Early 2021
tags: Magento 2, Extensions, Mageplaza, Amasty, PHP
---

When I moved from testing Magento stores into building them, at a Magento agency in Riga, a big part of the work was third-party extensions. Brand stores need layered navigation, promotions, SEO tools, Google integrations, payment methods and admin tools, and nobody writes all of that from scratch. I integrated extensions from Mageplaza, Amasty, Google and other vendors, and adapted them to each brand.

An extension saves weeks when it fits. When it doesn't, it becomes the part of the store nobody dares to touch. This is how I learned to tell the difference, and how to change an extension without owning its problems.

## Check it before you install it

Before an extension goes anywhere near the store, answer a few questions:

- **Does it support your Magento version?** Vendors list the versions they test on. An extension made for 2.3 may install on 2.4 and break at checkout.
- **Does it install through Composer?** Then it lives in `vendor/`, can be updated with one command, and its version is pinned in `composer.lock`. A ZIP copied into `app/code` is harder to update and easy to edit by accident.
- **What does it override?** Look at its `di.xml`. Plugins (interceptors) are fine. A `preference` that replaces a core class is a warning sign, because only one module can win, and two extensions replacing the same class will clash.
- **What does it add to checkout and the product page?** Those pages carry the money. Every extra script or block there needs a reason.

Install it on a copy of the store first, with the store's real theme and other extensions, and click through checkout. Extensions often work alone and fail next to each other.

## Change it without editing it

The brand always wants something slightly different from what the extension does. The rule I follow: **never edit files in `vendor/`**. The next `composer update` throws the change away, and nobody will remember it was there.

Magento gives you better tools:

- **A plugin** (`before`, `after` or `around`) on the extension's public method changes its input or output from your own module.
- **A layout XML file** in your theme moves, removes or adds blocks without touching the extension's templates.
- **A template override** in your theme replaces one `.phtml` file when the markup has to change. Copy only the file you need, and check it again when the extension updates.
- **Configuration** often already does what you need. Read the extension's settings and docs before writing code.

All of that goes in a small module of your own, such as `Brand_AmastyCustomisation`, so anyone can see what was changed and why.

## Multi-store makes it harder

Brand stores are often several stores on one Magento install, for different countries or languages. An extension's settings can differ per website and per store view, and that's where many bugs hide: a feature switched on in one country and forgotten in another, or a translation missing in one store view. Check the extension's settings at every scope it supports, not only the default.

## Keep upgrades possible

Magento releases security patches several times a year, and extensions have to follow. To keep that painless:

- Pin extension versions in Composer and update them on purpose, not by accident.
- Keep a short list of every extension, why it's there and who asked for it. Remove the ones nobody uses.
- After every update, click through the same checklist: product page, cart, checkout, the admin pages the extension adds.

## What it taught me

Integrating extensions is a fast way to learn to read other people's code. You learn how Magento's dependency injection, plugins and layouts work much faster when you have to fit someone else's module into a store than when you write your own.

If your Magento store has extensions that fight each other, or ones nobody dares to update, send me the list and I'll tell you which ones to keep.

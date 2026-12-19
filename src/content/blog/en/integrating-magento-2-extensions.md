---
title: "Mageplaza, Amasty and Google extensions in Magento 2: integrating and customising them"
description: What I learned integrating and customising third-party Magento 2 extensions for brand stores: checking them before install, changing vendor code safely, and keeping upgrades possible.
date: 2026-12-19
period: Early 2021
tags: Magento 2, Extensions, Mageplaza, Amasty, PHP
---

When I moved from testing Magento stores into building them, at a Magento agency in Riga, a big part of the work was third-party extensions. Brand stores need layered navigation, promotions, SEO tools, Google integrations, payment methods and admin tools, and nobody writes all of that from scratch. I integrated extensions from Mageplaza, Amasty, Google and other vendors, and customised them and existing Magento modules to fit each client's needs.

An extension saves weeks when it fits. When it doesn't, it becomes the part of the store nobody dares to touch. This is how I learned to tell the difference, and how to customise an extension so it does what the client needs.

## Check it before you install it

Before an extension goes anywhere near the store, answer a few questions:

- **Does it support your Magento version?** Vendors list the versions they test on. An extension made for 2.3 may install on 2.4 and break at checkout.
- **Does it install through Composer?** Then it lives in `vendor/`, can be updated with one command, and its version is pinned in `composer.lock`. That is where an extension you don't plan to change should stay. Code in `app/code` has to be updated by hand, so keep that folder for modules you own.
- **What does it override?** Look at its `di.xml`. Plugins (interceptors) are fine. A `preference` that replaces a core class needs a closer look, because only one module can win, and two extensions replacing the same class will clash.
- **What does it add to checkout and the product page?** Those pages carry the money. Every extra script or block there needs a reason.

Install it on a copy of the store first, with the store's real theme and other extensions, and click through checkout. Extensions often work alone and fail next to each other.

## Customising it for the client

The client always wants something the extension doesn't do. Sometimes a setting or a small change on top is enough. More often, client needs meant customising the extension itself, and existing Magento modules too: changing their logic, their admin pages and their templates until they did what the brand needed.

That means changing vendor code, and there's no way around it. What matters is doing it so the change isn't lost on the next install or update. Here are the ways to do it, from lightest to heaviest:

- **A plugin** (`before`, `after` or `around`) on a public method, from your own module, when you only need to change what goes in or comes out.
- **A preference** that replaces the extension's class with your own subclass, when the logic itself has to change. Only one module can win a preference, so check nothing else replaces the same class.
- **Layout XML and template overrides** in your theme, when the markup or the blocks on a page have to change.
- **A patch file** applied by Composer (for example with `cweagans/composer-patches`), when you have to change the extension's own files. The change lives in the repository, is re-applied on every install, and fails loudly if an update changes the same lines.
- **Taking the extension over**: moving it into `app/code` and owning it, when the customisation is so deep that the vendor's updates no longer apply. Then it's your code, with your tests.

On those projects, when an extension's own code had to change, I took the last route: I moved the extension into `app/code`. From then on it's the project's code. It lives in the repository, and every change to it shows up in the history like any other change.

If you take an extension over, three habits keep it manageable:

- **Keep one copy.** Remove the Composer package when you move the module, so the same module isn't in `vendor/` and in `app/code` at once.
- **Commit the vendor's version first, untouched**, and make your changes in later commits. Then the history shows exactly what you changed.
- **Write down the version you started from.** When the vendor ships a security fix, you can compare their new version with that one and bring the fix over by hand.

What to avoid is editing files in `vendor/` by hand and leaving it at that. The next `composer install` on another machine throws the change away, and nobody remembers it was there. Whichever way you pick, keep a short note in the repository of what you changed in which extension and why.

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

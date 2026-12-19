---
title: "Fixing PayPal and connecting Koongo"
description: Two jobs for a fashion retailer's Magento 2 store. A script conflict from an extension stopped PayPal from loading, and Koongo connected the store to the Miinto marketplace with products, stock, prices and orders.
date: 2026-12-19
period: Mid 2025
tags: Magento 2, PayPal, Koongo, Miinto, Payments, Integrations, Freelance
---

Two jobs for the same fashion retailer in Riga, a freelance client of mine. One was a payment method that didn't load. The other was a new sales channel.

## Part 1: PayPal that wouldn't load

PayPal failed to load in the store. The cause was a script conflict: the script of a Magento extension got in the way of PayPal's own.

This kind of fault is nasty for one reason. Nothing fails on the server. No error is logged and no order is refused. The customer just doesn't get a working PayPal option, and a customer who wanted to pay with PayPal doesn't report a bug. They leave.

This is how I'd track down a fault like it.

### 1. Look where it happens: in the browser

Open the checkout in a clean browser profile, with the developer tools open.

- **The console** shows JavaScript errors and usually names the file that threw them.
- **The network tab** shows whether PayPal's script was requested at all, whether it arrived, and whether it was loaded twice.

### 2. Find out who else is on the page

A checkout page carries scripts from many extensions: tracking, chat, address lookup, other payment methods. Typical conflicts:

- **The same library twice.** An extension brings its own copy of a library the page already has, in another version.
- **PayPal's script loaded twice,** by two extensions with different settings.
- **One script breaking the rest.** A script that fails early can stop everything after it from running, including scripts that have nothing to do with it.
- **Something changed by an update.** A script that used to load after PayPal now loads before it.

### 3. Halve the list

If the console doesn't name the culprit, use a copy of the store. Switch off half of the extensions that touch the checkout and try again. Whichever half still has the problem, halve it again. Ten extensions take four rounds.

### 4. Fix the cause, not the symptom

- Load the extension's script only on the pages that need it, not on the checkout.
- Remove the second copy of a shared library.
- Fix the loading order.
- If the extension itself has to change, own that change properly. I wrote about that in [a post on extensions](/blog/integrating-magento-2-extensions).

### 5. Make sure you hear about it next time

- **A browser test after every release:** open the checkout, choose PayPal, check that its button is really there.
- **Watch the mix of payment methods.** If PayPal normally takes a steady share of orders and one day it takes none, that's an alert, even though nothing has "failed".

## Part 2: Koongo, and through it Miinto

The second job was a sales channel: Miinto, a fashion marketplace. The connection goes from Magento to Koongo and from Koongo to Miinto. Koongo is a marketplace integrator. It takes the store's products and turns them into what each marketplace expects.

The connection carries three things:

- **The product feed** from Magento to the marketplace.
- **Stock and price updates,** so the marketplace sells what is really there, at the current price.
- **Marketplace orders back into Magento,** so they are fulfilled like any other order.

What to get right in an integration like this:

- **The marketplace's vocabulary.** A marketplace has its own categories, sizes and colours. Koongo maps Magento's attributes to them with rules. The cleaner the store's own data, the shorter that mapping. A [catalogue clean-up](/blog/cleaning-up-tens-of-thousands-of-products) pays off here.
- **Start small.** Send a few products first and follow one of them all the way: listed, ordered, order in Magento, stock lowered.
- **Orders are orders.** A marketplace order in Magento should reserve stock like an order from the store itself, and carry a clear mark of where it came from.
- **Don't write to the customer twice.** The marketplace already sends its own confirmation. The store's own order emails should stay quiet for marketplace orders.
- **Stock is the risk.** The last piece of a size can be sold in the store and on the marketplace in the same minute. I wrote about that in [a post on stock sync](/blog/one-stock-sync-erp-warehouses-marketplaces).

## The checklist

- For a payment method that won't load: browser console and network tab first.
- The list of checkout scripts halved until the conflict is found.
- A browser test for every payment method after each release.
- An alert when a payment method's share of orders drops to nothing.
- Marketplace mapping built on clean product data.
- One product followed through the whole route before the rest go live.
- Marketplace orders reserving stock, marked with their origin, without double emails.

If a payment method in your store works "most of the time", or you want to sell on a marketplace without typing orders over, send me a link and I'll tell you what I'd check first.

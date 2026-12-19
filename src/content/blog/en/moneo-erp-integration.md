---
title: "Connecting Magento 2 to the Moneo ERP"
description: Integrating a fashion retailer's Magento 2 store with the Moneo ERP. Products, stock, prices, orders, customers and invoices move between the two through Moneo's API every few minutes.
date: 2026-12-19
period: September 2026
tags: Magento 2, Moneo, ERP, Integrations, Inventory, Freelance
---

In September 2026 I connected a fashion retailer's Magento 2 store to its ERP, Moneo. The retailer is a freelance client of mine in Riga, with physical shops, an online store and marketplaces next to it.

## What the integration does

Six kinds of data move between the store and the ERP:

- products,
- stock,
- prices,
- orders,
- customers,
- invoices.

The two systems talk through Moneo's API, and the sync runs every few minutes.

Before, stock in the store was updated by hand. Now nobody copies numbers between systems.

The rest of this post is how I'd design an integration like this. It's general advice for connecting a store to an ERP, not a description of the retailer's setup.

## 1. One owner for every kind of data

The first decision has nothing to do with code. For each kind of data, which system is right when the two disagree?

A common split:

- **The ERP owns** products as items you can sell, stock, prices and invoices. It's where goods are received and counted and where the books are kept.
- **The store owns** what only exists online: descriptions, photos, the order at the moment it's placed, and the customer's account.

Write that table down and get it agreed. Most integration bugs are really two systems that both believe they own the same field.

## 2. Every few minutes, only what changed

A sync that runs every few minutes can't move everything every time. It asks one question: what changed since I last asked?

- **Keep a marker** for each kind of data: the moment of the last successful sync.
- **Move the marker only after success.** If a run fails halfway, the next one starts from the old marker and does the work again.
- **Make repeating harmless.** Every write is "create or update this record". Doing it twice gives the same result as doing it once.
- **Overlap a little.** Ask for changes since slightly before the marker. Clocks on two systems never agree exactly, and a repeated record costs nothing when repeating is harmless.

## 3. One key in both systems

Products meet on the SKU. Orders meet on the order number. Customers need a decision: email address, or an ID that one system gives and the other stores.

Whatever the key, keep a table that says "this record here is that record there". When someone asks why a product didn't update, that table is the first place to look.

## 4. Orders into the ERP, exactly once

An order that reaches the ERP twice is shipped twice or invoiced twice. An order that never reaches it isn't shipped at all.

- **Give each order a sync state** in the store: new, sent, confirmed, failed.
- **Use the store's order number as the unique reference** in the ERP, so a second attempt is recognised as the same order.
- **Expect refusals.** The ERP can say no: a product it doesn't know, a customer it can't match. Those orders go onto a list with the reason, and a person sorts them out the same day.

## 5. Invoices from one place

An invoice needs a number from one unbroken sequence, and the books have to contain every invoice. So the invoice is created where the books are, in the ERP, and the store shows that invoice to the customer. Two systems that each number their own invoices will disagree by the end of the first month.

## 6. Big catalogues need a nightly check

Syncing only what changed is fast, but one missed change stays wrong until that record changes again. With a large catalogue, some will be missed.

So once a night, compare the whole thing: every SKU's stock and price in the ERP against the store. Fix the differences and count them. A count that goes up from one night to the next means something in the sync is leaking. I wrote more about that in [a post on stock sync](/blog/one-stock-sync-erp-warehouses-marketplaces).

## 7. When one side is down

The ERP will have maintenance. The store will have a slow day.

- **Wait and retry,** with growing pauses, and don't lose what was queued.
- **Alert on age.** "The last successful sync was 30 minutes ago" is the alert that matters. It catches every kind of failure, including the ones that throw no error.

## The checklist

- A written table of which system owns which data.
- A marker per kind of data, moved only after success.
- Writes that are safe to repeat.
- One key per kind of record, and a table that links both sides.
- Orders sent once, with a state and a list for refusals.
- Invoices numbered in the ERP only.
- A nightly comparison of everything, with the differences counted.
- An alert when the last good sync is too old.

If your store and your ERP are kept in step by exports, imports and a person, send me what moves between them and I'll tell you what I'd automate first.

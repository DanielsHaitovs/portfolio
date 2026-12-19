---
title: "Selling on Farfetch: integrating a fashion store's catalogue"
description: Integrating a fashion retailer's Magento 2 store with Farfetch through its API. Products, stock and prices go out, orders come back, and what a marketplace integration has to get right.
date: 2026-12-19
period: December 2026
tags: Magento 2, Farfetch, Marketplaces, Integrations, Inventory, Freelance
---

In December 2026 I integrated a fashion retailer's Magento 2 store with Farfetch. The retailer is a freelance client of mine in Riga. Farfetch is a global marketplace for luxury fashion, so it puts the retailer's products in front of customers far beyond Latvia.

## What the integration does

It talks to Farfetch's API directly, without a feed tool in between.

- **Out to Farfetch:** products, stock and prices.
- **Back from Farfetch:** orders.

For another marketplace, Miinto, the same store uses [a feed manager](/blog/paypal-fixes-and-koongo-integration). This post is about what a direct marketplace integration has to get right. It's general advice, not a description of Farfetch's API or of the retailer's setup.

## 1. Feed tool or direct API?

A feed tool gets you onto a marketplace quickly. Someone else maintains the connection, and you map your attributes in a screen.

A direct integration costs more to build. In return you decide how fast stock updates go out, how orders are handled and what happens when something fails. For a channel that matters, with a large catalogue and stock that changes all day, that control is often worth the work.

## 2. Products: their catalogue, not yours

A marketplace doesn't publish your product page. It fits your product into its own catalogue, with its own categories, size scales, colours and brand list.

- **Map once, in data.** A table from your attribute values to theirs, which the team can edit. Don't bury it in code.
- **Sizes need care in fashion.** An Italian 50, a UK 40 and an L can be the same jacket. Sending the wrong scale produces returns.
- **Identifiers matter.** Barcode, brand and the brand's own style code are how a marketplace recognises a product it may already know.
- **Expect refusals per product.** Keep a list of what was refused and why, so someone can fix the data. A refused product must never block the rest.

## 3. Stock: the number that costs money

On a marketplace, selling something you don't have is more than an awkward email. Marketplaces keep score of cancelled orders, and sellers with too many lose visibility or their place.

Fashion makes it harder, because many items exist once in each size.

- **Send changes quickly,** SKU by SKU, as soon as a sale or a return changes the number.
- **Send everything now and then,** to repair what a lost update left wrong.
- **Keep a buffer** where one piece can't be promised twice. For a marketplace, selling the last unit is often not worth the risk.
- **One source of truth.** Stock for every channel comes from the same number. I wrote about that in [a post on stock sync](/blog/one-stock-sync-erp-warehouses-marketplaces).

## 4. Prices: more than one number

A marketplace that sells in many countries has currencies, sale periods and its own rules about discounts.

- **Decide who converts currency.** You or the marketplace, never both.
- **Sale prices have dates.** Send the start and the end with the price, so the sale ends there when it ends in the store.
- **Check after sending.** Read back what the marketplace now shows for a sample of products. A price is only right when it's right on their side.

## 5. Orders: back into the same flow

An order from a marketplace should end up where every other order goes.

- **Create it in the store as an order,** marked with where it came from. It reserves stock straight away, like any order.
- **Never twice.** The marketplace's order number is the unique key, enforced by the database.
- **Deadlines are part of the order.** Marketplaces expect confirmation and shipping within a set time. Show that deadline to the people who pack.
- **Report back.** Confirmed, shipped, tracking number, returned. Every step the marketplace expects to hear about is sent, and sent again until it's accepted.
- **No second email.** The marketplace talks to its customer. The store's own order emails stay off for these orders.

## 6. Know when it stops

An integration like this fails quietly. The store keeps working, and the marketplace just goes stale.

- **Alert on silence:** no stock update accepted in the last hour, or no orders on a day that always has some.
- **Compare every night:** what the marketplace says you have against what you really have.
- **Keep what was sent and received,** so "what did we tell them?" has an answer.

## The checklist

- A decision between feed tool and direct API for each channel.
- Attribute, size and category mapping kept as data.
- Refused products listed with the reason, and not blocking the rest.
- Stock changes sent quickly, full stock sent regularly, a buffer on single pieces.
- One source of truth for stock across all channels.
- Prices checked on the marketplace's side after sending.
- Marketplace orders as normal orders, created once, with their deadlines visible.
- Alerts on silence and a nightly comparison.

If you want to sell on a marketplace and wonder whether your product data and stock are ready for it, send me a link to your store and I'll tell you what I'd fix first.

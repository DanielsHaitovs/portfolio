---
title: "Taking over Amazon: one app for orders from 7 Amazon channels"
description: What it takes to bring orders from seven Amazon marketplaces into one order system and on to production, with one order format, no duplicates, late changes handled and a screen for the exceptions.
date: 2026-12-19
period: Late 2023
tags: NestJS, Next.js, Amazon, SP-API, Integrations, Order processing
---

A Dutch manufacturer I worked for sells in seven countries, through its own stores and through an Amazon channel in each country. At one point I took over the Amazon technical side. The main piece was an app, built with NestJS and Next.js, that brings the orders from all seven Amazon channels into the company's own system and on to production, with no manual steps.

The app read the orders in two ways: through Amazon's API and from the order report files of Seller Central. In the other direction it sent the shipment confirmation and the tracking number back to Amazon. Stock was never part of it. The products are produced in-house, so there is no stock to keep in sync.

Marketplace orders look simple: fetch them and save them. The work is in everything around that. Seven channels mean seven languages, several currencies and tax rules, and a customer who expects the parcel just as fast as from any other seller. This post is what an order pipeline like that has to get right, whatever you build it with.

## 1. One order format inside

Production should not care where an order came from. An order from Amazon in Poland and an order from the web store in France should arrive in the same shape: the same product codes, the same address fields, the same statuses.

So the first job is a translation layer:

- **Products.** Amazon knows a listing by its own identifiers and by the seller's SKU. Map every listing to the product code production uses, and decide what happens when a mapping is missing.
- **Money.** Keep the currency and the tax as Amazon reports them. Don't recalculate them.
- **Addresses.** Formats differ per country. Normalise them once, on the way in.
- **The original.** Store the order exactly as it arrived next to your own version. When someone asks "what did Amazon actually send us?", you can answer in a minute.

## 2. More than one way to hear about an order

A reliable pipeline never depends on one way of hearing about orders. Amazon offers three, and they cover for each other:

- **Notifications.** Through the Selling Partner API you subscribe to order changes, and Amazon puts a message on a queue when an order is created or changes status. It's fast, and you don't have to keep asking.
- **Polling.** On a schedule, ask the Orders API for everything that changed since the last run (`searchOrders` in the current version of the API). It's slower, but it finds whatever a lost notification missed.
- **Order reports.** Seller Central produces report files that list the orders of a period. Read them on a schedule and compare them with what your system already has. An order that is in the report and not in your database is a gap you want to hear about the same day.

For Europe there's one API endpoint, and the Netherlands, Germany, France, Spain, Italy, Poland and the UK are separate marketplaces behind it. Each order says which marketplace it belongs to.

The API has rate limits per operation. Put the calls on a queue, respect the limits and retry with a growing pause. A sale with ten times the usual orders should make the pipeline slower, not make it fail.

## 3. Never create an order twice

Notifications can arrive twice. A polling run can overlap with a notification. A worker can crash halfway and start again. If each of those creates a new order, production makes the same product twice.

The fix is the same as for payment callbacks:

- Use Amazon's order ID as a unique key in your database, enforced by the database and not only by the code.
- Write every step so it can run again safely. "Create or update this order" instead of "create an order".
- Send an order to production once, and record that you did, in the same transaction as the status change.

## 4. Orders change after you first see them

An Amazon order is not final the moment it appears:

- **Pending.** The order exists, but the payment isn't authorised yet. It's not ready to be made or shipped, and it may never be.
- **Unshipped.** Paid and waiting for you. This is the moment to act.
- **Cancelled.** Can still happen after you've seen the order.

For a company that makes the product after the order comes in, one question matters most: at which point is it too late to stop? Decide that point, release orders to production only when they're paid, and handle a cancellation differently before and after it.

## 5. Tell Amazon what happened

The loop isn't closed when the parcel leaves. Amazon expects a shipment confirmation with the carrier and tracking number, and a confirmation that comes late counts against the seller's late shipment rate. The same app that brings orders in should send the confirmation back as soon as production and shipping report it, and retry until Amazon accepts it. The app I built did that for all seven channels.

## 6. Take only the personal data you need

Buyer names and addresses are restricted data in Amazon's API. An app needs specific approval to read them, and Amazon sets rules for how they're stored. Request only the access the job needs, keep the data only where production and shipping use it, and delete it when it's no longer needed. That's good practice under GDPR as well.

## 7. A screen for the exceptions

Fully automatic doesn't mean nobody looks. It means people only look at the orders that need a person:

- A list of orders that couldn't be processed, with the reason in plain words: unknown product, address that failed validation, Amazon rejected the confirmation.
- A button to retry after the cause is fixed.
- Orders per channel per hour, and an alert when a channel that normally has orders goes quiet. A silent channel is the failure no error log shows.

## The checklist

- One internal order format, with the original order stored next to it.
- Notifications for speed, polling and order reports for whatever they miss.
- Amazon's order ID as a unique key, and steps that are safe to repeat.
- Only paid orders go to production, with a clear point of no return.
- Shipment confirmations sent back, with retries.
- As little personal data as possible, deleted on time.
- A screen for failed orders and an alert for quiet channels.

If your marketplace orders still reach your system by export, copy and paste, send me how they travel today and I'll tell you what I'd automate first.

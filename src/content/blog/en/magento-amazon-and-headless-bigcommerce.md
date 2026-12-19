---
title: "7 Magento stores, 7 Amazon channels and a move to headless BigCommerce"
description: Keeping 7 Magento stores and 7 Amazon channels running while migrating, together with the team, to headless BigCommerce country by country. My part was the data, the NestJS services and the new front end.
date: 2026-12-19
period: Second half of 2024
tags: Magento 2, NestJS, Next.js, Amazon, BigCommerce, Headless
---

In the second half of 2024 I had two jobs at once at a Dutch manufacturer. The first was keeping things running: seven Magento stores, for the Netherlands, Germany, France, Spain, Italy, Poland and the UK, with an Amazon channel next to each. The second was replacing what I was keeping running. Together with the team, I migrated the stores from Magento to headless BigCommerce.

## My part

- **Moving the data:** products, customers and orders.
- **Pointing the NestJS services at BigCommerce.** Those services handle orders, customers, discounts, marketing and more, and until then they talked to Magento.
- **The new front end.**

The switch was made country by country, and the responsibilities in the team were shared equally. The checkout and the payments were not my part.

The rest of this post is how I'd plan a migration like this. It's general advice, not a record of the manufacturer's project.

## 1. One country at a time

Switching every store on the same day is one big bet. Switching country by country is seven small ones.

- **A problem stays small.** If something goes wrong, one country is affected, and that country can go back to the old store.
- **Each switch teaches the next.** Start with the smallest country. By the time the biggest one moves, the steps are routine.
- **The price is time with two platforms.** For months, everything behind the stores has to work with both. Plan for that from the start. It's the subject of step 3.
- **Stay away from the busy season.** Plan the switches around it, not through it.

## 2. Moving the data

- **Keep the keys that people know.** IDs change between platforms. SKUs, email addresses and order numbers must not. Keep a table of old ID and new ID for everything you move.
- **Products.** A Magento configurable product with its simple products becomes one BigCommerce product with variants. Options, images and URLs all need a mapping. Every old URL has to keep working or get a redirect, or the search traffic is gone on day one.
- **Customers.** Passwords can't be moved. BigCommerce's API can create a customer who has to set a new password at the next login. Tell customers in an email before the switch, not at the moment they fail to log in. The API takes ten customers per call, so a large customer base is a background job, not a script someone watches.
- **Orders.** Decide what the old orders are for. Customers want their history, support wants to find an order by its number, and finance wants the totals to stay the same. Importing an old order must never send an email or reach production a second time.
- **Rehearse.** Run the whole migration into a test store, count both sides per country, fix what differs and run it again. On the day of the switch, move only what changed since the last run.

## 3. Services that work with both platforms

The services behind the stores shouldn't know which platform an order came from.

- **One interface, two adapters.** A service asks for "the order" or "the customer". An adapter for Magento or one for BigCommerce answers, in the same format.
- **A setting per country** says which platform is live there. On the day of a switch, that setting changes and the code doesn't.
- **Webhooks, read carefully.** BigCommerce reports new orders through webhooks. Two details from its documentation matter. The message carries only the order's ID, so the service fetches the order itself. And the "order created" event also fires for orders whose payment failed or isn't finished, so check the status before anything goes to production.
- **Everything behind stays the same.** Production, invoices and the [Amazon channels](/blog/amazon-orders-from-7-channels) keep working with the same internal order format, and don't notice the migration.

## 4. The new front end

Headless means the front end is its own application. It gets products, prices and the cart from BigCommerce through its APIs and decides for itself how the store looks.

- **One codebase, seven countries.** Language, currency and tax display are configuration. Seven copies of the same front end would be seven places to fix every bug.
- **SEO before design.** The same URLs or redirects, titles and descriptions carried over, links between the country versions, and sitemaps. Check all of it on the first country before the second one moves.
- **Speed as a rule, not a hope.** Set a limit for page weight and loading time at the start and test against it in every release.

## 5. While the old store is still open

Until the last country has moved, the old platform still earns money.

- **Security patches and real bugs only.** Every new feature is built on the new platform.
- **Keep the list of double work short.** A change that customers in every country need has to be made twice, once on each side.
- **Leave the old store readable** for a while after a switch. It's the fastest way to answer "what did this look like before?".

## The checklist

- Countries switched one by one, smallest first, away from the busy season.
- A table of old and new IDs, and redirects for every old URL.
- Customers told about the password reset before the switch.
- Old orders imported without emails and without reaching production.
- The migration rehearsed and counted on both sides.
- Services behind one interface, with a setting per country.
- Order webhooks checked for status before production.
- One front end for all countries, with SEO and speed checked on the first one.

If you're planning to move from Magento to another platform and can't afford a bad week, send me what your store is connected to and I'll tell you where the risks are.

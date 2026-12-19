---
title: "Getting a Magento store through peak season: tens of thousands of orders a day"
description: How a Magento store with trouble on product pages, checkout, cron and emails got through a peak of tens of thousands of orders a day, using Varnish, Redis, scheduled indexers, a cron clean-up and fewer slow extensions.
date: 2026-12-19
period: 2022
tags: Magento 2, Performance, Peak season, Varnish, Redis, Cron, E-commerce
---

In 2022 I moved to the Netherlands to work for a manufacturer that sells its products online in seven countries. Its peak season runs from the end of April to mid-September, and in those months the stores have to take tens of thousands of orders a day. My first job was to fix what was breaking and get Magento ready for it.

## What was going wrong

When I joined, the problems showed up in six places: the product page, the checkout, cron, emails, orders and the XML order files that are generated for production.

That looks like six separate problems. In Magento they usually come down to a few causes. Pages are slow when requests that a cache could answer start PHP anyway. Emails, order processing and file generation usually run as background jobs, so when cron falls behind, they fall behind together. The order files matter most, because production works from them: a late file is a late order.

A peak makes all of it worse, because orders are expensive. Visitors who only look can be served from a cache. An order has to be checked, written to the database, paid, emailed and passed on to production. A store that feels fine on a normal day can drop orders on its best day of the year.

These are the five things I changed.

## 1. Varnish in front of the store

With a full-page cache, a visitor who is only looking gets the page from memory and Magento never starts. In production that cache should be Varnish, which Magento supports out of the box. This is what makes a slow product page fast.

Having Varnish is not the same as using it well. Four things to check:

- **The hit rate.** `varnishstat` shows hits and misses. The home page, category pages and product pages should come from the cache almost every time.
- **Pages that can't be cached.** One block marked `cacheable="false"` in a layout file makes the whole page uncacheable. An extension can do that to every product page without anyone noticing, so search the code for it.
- **Campaign links.** Tracking parameters such as `utm_source` or `gclid` make every ad link look like a new page. Magento's Varnish configuration strips the common ones. Add any parameter your own campaigns use that it doesn't know.
- **Cache flushes.** Flushing the whole cache in a busy hour sends every visitor to PHP at once. In peak season, flush only what changed.

## 2. Redis for cache and sessions

Out of the box, Magento keeps its cache and its sessions in files on the server. That's slow under load, and it stops working well as soon as there is more than one server. Redis keeps both in memory, shared by every server.

- **Keep cache and sessions apart**, in separate Redis instances if you can. Then clearing the cache never logs customers out in the middle of a checkout.
- **Give it enough memory for the peak.** A cache that runs out of memory throws entries away, and the store has to rebuild them at the worst moment.

## 3. Indexers on schedule

Magento keeps index tables so the storefront doesn't have to calculate prices, stock and category contents on every request. In "Update on Save" mode, every product saved in the admin is reindexed on the spot, and that work competes with customers.

`bin/magento indexer:set-mode schedule` switches the indexers to "Update by Schedule". Changes are then collected and indexed by cron in the background. `bin/magento indexer:status` shows the mode of each indexer and how far behind it is.

## 4. Cron and queues cleaned up

Cron is the part of Magento nobody looks at until something is late. Scheduled indexers, emails, order processing and generated files, such as the order files for production, all wait for it. If one job hangs or runs for an hour, everything behind it waits too.

What a clean-up covers:

- **Check that cron really runs** every minute, and look in the `cron_schedule` table for jobs that are missed, failed or still "running" long after they should have finished.
- **Move heavy jobs to their own cron group.** Groups can run in separate processes, so a long export or import can't hold up order emails.
- **Remove jobs nobody needs.** Old extensions leave cron jobs behind that still run every few minutes.
- **Keep the history short.** The `cron_schedule` table grows quickly. The cron settings in the admin control how long finished jobs are kept.
- **Check the queues.** If work goes onto message queues, the consumers must be running and keeping up, or the queue grows quietly until someone notices orders are stuck.

## 5. Slow extensions removed or fixed

Every extension adds its own code to the pages that matter most: blocks on the product page, and observers and plugins on the checkout and on order placement. Each one runs for every visitor or every order.

So go through the list of installed extensions:

- **Not used any more:** remove it, including its cron jobs and its database changes if nothing depends on them.
- **Used, but slow:** find what it does on the product page and in the checkout, and fix it. Often it loads something on every request that could be cached, or calls another system and waits for the answer.
- **Blocking the cache:** an extension that makes a page uncacheable (see step 1) costs more than all its features are worth.

## How the peak went

The peak went well. There was no downtime, no missing orders and no stuck orders, which means production received every order.

None of the five changes is unusual. They are what Magento itself recommends for a production store. What mattered was that all of them were configured properly before the busy months began.

## The checklist

- Write down what is slow or breaking today: pages, checkout, cron, emails, orders, generated files.
- Varnish in front, with a high hit rate and no uncacheable product pages.
- Cache and sessions in Redis, kept apart, with memory to spare.
- Indexers on "Update by Schedule".
- Cron running every minute, heavy jobs in their own group, queues keeping up.
- Extensions you don't need removed, slow ones fixed.

If your store slows down or drops orders exactly when it's busiest, send me what happened last time and I'll tell you where I'd start.

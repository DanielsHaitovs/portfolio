---
title: "Getting a Magento store through peak season: tens of thousands of orders a day"
description: How I prepare a Magento 2 store for its busiest weeks, from the full-page cache and a lighter checkout to cron, the database, load tests and what to watch on the day.
date: 2026-12-19
period: 2022
tags: Magento 2, Performance, Peak season, Checkout, Varnish, Load testing, E-commerce
---

In 2022 I moved to the Netherlands to work for a manufacturer that sells its products online in seven countries. My first job there was fixing problems and getting Magento ready for peak season, when the stores had to take tens of thousands of orders a day.

A peak is not just "more traffic". Visitors who only look are cheap, because a cache can answer them. Orders are expensive. Every order is checked, written to the database, paid, emailed and passed on to the systems behind the store. A store that feels fast on a normal day can stop taking orders on its best day of the year.

This post is the order I work in when a Magento 2 store has to get through a peak. It's a general checklist, not that company's configuration.

## 1. Know the number you have to survive

"Make it faster" is not a target. Before changing anything, write down three things:

- **Orders in the busiest hour** of the last peak, and what you expect this year. Orders don't arrive evenly, and a daily total hides the hour when everybody orders at once.
- **What broke last time.** Ask the people who were there and read the logs: slow pages, failed checkouts, orders that got stuck halfway.
- **Where the time goes today.** A monitoring tool such as New Relic, MySQL's slow query log and Magento's own logs show which pages and queries are slow before any extra load arrives.

Everything after this is aimed at those numbers.

## 2. Keep browsing away from PHP

Most visitors in a peak are looking, not buying. With a full-page cache, their pages come from memory and Magento never starts. In production that cache should be Varnish, which Magento supports out of the box.

Having Varnish is not the same as using it. Check four things:

- **The hit rate.** `varnishstat` shows hits and misses. The home page, category pages and product pages should come from the cache almost every time. If they don't, find out why before the peak does.
- **Pages that can't be cached.** One block marked `cacheable="false"` in a layout file makes the whole page uncacheable. An extension can do that to every product page without anyone noticing, so search the code for it.
- **Campaign links.** Tracking parameters such as `utm_source` or `gclid` make every ad link look like a new page. Magento's Varnish configuration strips the common ones. Add any parameter your own campaigns use that it doesn't know.
- **Cache flushes.** Flushing the whole cache in a busy hour sends every visitor to PHP at once. During a peak, no deployments and no "flush everything".

## 3. Make placing an order do less

Checkout can't be cached. The way to get more orders through it is to make each order cheaper. Look at everything that happens between the click on "Place order" and the success page, and move out what the customer doesn't have to wait for:

- **Order emails.** Turn on asynchronous sending under Stores > Configuration > Sales > Sales Emails > General Settings. The confirmation then goes out by cron shortly after, not inside the customer's request.
- **The admin order grid.** With `bin/magento config:set dev/grid/async_indexing 1`, the grid in the admin is updated by cron and no longer on every single order.
- **Calls to other systems.** If placing an order also calls an ERP, a CRM or a label service and waits for the answer, checkout is as slow and as fragile as that system. Save the order, put the rest on a queue, and let a background worker make the call and retry it when it fails.
- **Custom code on order events.** Every observer and plugin on order placement runs for every order. List them and time them. This is where forgotten extensions cost the most.

Adobe Commerce, the paid edition, can go one step further and put the order placement itself on a queue.

## 4. Get indexers and cron in order

Background work is what keeps the storefront light, so it has to be healthy:

- **Indexers on "Update by Schedule".** In "Update on Save" mode, every product saved in the admin is reindexed on the spot and competes with customers. `bin/magento indexer:set-mode schedule` moves that work to cron.
- **Cron that really runs.** Scheduled indexers and the asynchronous emails and grid from step 3 all depend on it. Look in the `cron_schedule` table for jobs that were missed or that run for a long time.
- **Queue consumers.** If work goes onto message queues, check that the consumers are running and keeping up.
- **Heavy admin work outside busy hours.** Imports, mass price changes and full reindexes can wait until the night.

## 5. Give the database less to do

Under load, the database is usually where a store gives out first:

- **Find the slow queries.** Turn on the slow query log and read the plans with `EXPLAIN`. Custom modules and reports are the usual suspects. I wrote down that routine in [From 20 seconds to 0.4](/blog/slow-query-20-seconds-to-400-ms). The example there is PostgreSQL, but the steps are the same in MySQL.
- **Keep sessions and cache in Redis**, not in files or in the database.
- **Clean up big tables.** Old carts, cron history and logs grow for years. Magento cleans them itself when settings such as "Quote Lifetime (days)" are sensible and the clean-up cron runs. Check both.
- **Give MySQL and PHP enough memory, on purpose.** The InnoDB buffer pool should hold the data the store reads all the time. PHP-FPM should have as many workers as the server's CPU and memory can really carry, and no more.

## 6. Test the real journey before the peak does

Run a load test on a copy that looks like production, with the same data volume, the same extensions and the same cache in front. Script what customers do: open a category, look at products, add to cart, check out and pay with a test method. Tools such as k6 or JMeter can do this.

Run it at the load you expect, then at double. Watch what gives out first: PHP workers, the database, a queue or a third-party API. Fix that one thing and run the test again. Stop when the store holds the number from step 1 with room to spare.

## 7. On the day: freeze and watch

- **Freeze the code.** No releases and no new extensions shortly before or during the peak.
- **Put the important numbers on one screen:** orders per minute, error rate, checkout response time, queue length and cron delay.
- **Alert on missing orders.** "Far fewer orders than expected for this hour" catches the failures that never show up in an error log.
- **Decide in advance** who is on call, and how to roll back or switch off a feature that misbehaves.

## The checklist

- Know the busiest hour you have to survive, and what broke last time.
- Serve browsing from Varnish, and check the hit rate and uncacheable pages.
- Take emails, the order grid and third-party calls out of order placement.
- Indexers on schedule, cron and queue consumers healthy, heavy admin work at night.
- Fix slow queries, keep sessions in Redis and clean up big tables.
- Load test the full journey at double the expected peak.
- Freeze the code and watch orders per minute.

If your store slows down or drops orders exactly when it's busiest, send me what happened last time and I'll tell you where I'd start.

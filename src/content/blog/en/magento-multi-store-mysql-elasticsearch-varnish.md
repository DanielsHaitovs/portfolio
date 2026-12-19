---
title: "Learning e-commerce on real stores: multi-store, MySQL, Elasticsearch and Varnish"
description: The core concepts I learned building international Magento 2 stores: websites and store views, how product data sits in MySQL, why search runs on Elasticsearch, and what Varnish caches.
date: 2026-12-19
period: Mid 2021
tags: Magento 2, Multi-store, MySQL, Elasticsearch, Varnish
---

Testing stores showed me what breaks. Building them, at a Magento agency in Riga, showed me why. In one year I worked on international brand stores, and that's where I learned the core concepts of e-commerce development in practice: multi-store setups, the MySQL database underneath, Elasticsearch for search and Varnish for speed.

These four still come up on almost every Magento project, so here they are as I wish someone had explained them to me.

## Multi-store: websites, stores and store views

One Magento install can run many shops. It has three levels:

- **Website.** Has its own customers, prices and payment and shipping settings. Use a separate website when a country needs its own prices or its own customer accounts.
- **Store.** Has its own catalogue root, so different websites or stores can show different categories.
- **Store view.** Usually a language. Product names, descriptions and URLs can be translated per store view.

Most settings can be set at default, website or store view level. That's powerful and it's also where international stores go wrong: a tax rule, a currency or a shipping method set in one place and missed in another. When a bug shows up "only in Germany", check the configuration scope first.

## MySQL: why product data looks strange

Open Magento's database and products don't sit in one table. Magento stores them as **EAV** (entity, attribute, value): one table for the product, and separate tables for each type of attribute value, per store view. That's how one product can have a different name in every language and hundreds of custom attributes.

The cost is speed. Reading a product means joining many tables, so Magento builds **index tables** that flatten the data for the storefront. Two things follow:

- When data changes and the storefront doesn't, look at the **indexers** first (`bin/magento indexer:status`).
- On a big catalogue, set indexers to **Update by Schedule**, so changes are indexed by cron in the background instead of slowing down every save in the admin.

## Elasticsearch: search and layered navigation

Since Magento 2.4, catalogue search must run on a search engine. In 2021 that was Elasticsearch, and newer versions also support OpenSearch. It powers the search box and also the filters in category pages (layered navigation).

What I learned to watch:

- Product data reaches the search engine through the indexer, so a product missing from search is usually an indexing problem, not a search problem.
- Which attributes are searchable and filterable is set per attribute in the admin. Too many searchable attributes make results worse, not better.
- Each store view has its own index, so a language can be fine in one store and broken in another.

## Varnish: the full-page cache

Varnish sits in front of Magento and serves whole pages from memory, so most visitors never wait for PHP. Magento supports it out of the box and generates its configuration for you.

Two concepts make it work:

- **Public and private content.** The page is cached once for everyone. The parts that differ per person, such as the cart, the customer name or recently viewed products, are loaded afterwards through JavaScript. If something personal appears in the cached HTML, the next visitor sees someone else's cart.
- **Invalidation.** When a product changes, Magento tells Varnish which pages to throw away using cache tags. If prices on the storefront lag behind the admin, check that invalidation reaches Varnish.

## Why it mattered

Each of these looks like infrastructure, but each one shows up as a business problem: a wrong price in one country, a product missing from search, a slow category page, a cart showing up for the wrong person. Learning them on real international stores is what turned me from someone who builds pages into someone who understands how a store works.

If your Magento store has one of those problems and nobody can say why, send me what you're seeing and I'll tell you which of the four I'd check first.

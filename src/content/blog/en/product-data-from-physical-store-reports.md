---
title: "Filling a fashion store's catalogue from its physical shops' reports"
description: A NestJS service for a fashion retailer in Riga that takes the Excel and CSV exports from the shops' tills and fills in the Magento 2 store with new products, stock, prices, attributes and categories.
date: 2026-12-19
period: Early 2023
tags: Magento 2, NestJS, Freelance, Product data, Integrations
---

A fashion retailer in Riga has physical shops and a Magento 2 store. The shops' till system already knew the products: what they are, which sizes and colours exist, what they cost and how many are left. The online store needed the same data, and its stock was updated by hand.

The first thing I built for them, as a freelancer next to my full-time job, was a service that fills in the online store from the shops' own reports.

## What the service did

- **The reports** are Excel or CSV exports from the shops' till system.
- **Someone uploads a file,** and the service does the rest.
- **It fills in the Magento store** with new products, stock, prices, attributes such as size, colour and brand, and categories.
- **It's built with NestJS.**

The rest of this post is how I'd build a service like this today, step by step. It's general advice, not a description of the retailer's system.

## 1. Agree on the file first

The export is a contract between the till system and the service. Write it down before writing code.

- **One row per thing you can sell:** one size of one colour of one model, with its own SKU or barcode.
- **Fixed column names.** If someone changes a column in the till system, the upload should refuse the file and say why. It should never guess.
- **Read barcodes as text.** Excel likes to turn a long barcode into a number, drop its leading zeros or show it as `4.75E+12`.
- **Mind the CSV details.** Exports from European systems often use semicolons between columns and a comma in prices. The encoding decides whether letters like "ā" and "š" arrive in one piece.

## 2. Check everything before changing anything

- **Read the whole file first.** Collect every problem with its row number and a reason: no SKU, a price that isn't a number, a size nobody has seen before.
- **Show a summary before writing.** For example: 120 new products, 340 price changes, 2,000 stock changes. A person confirms it.
- **Stop the obviously wrong file.** If an upload would set half the catalogue to zero stock, it's more likely the wrong file than a very good week. Ask before going on.

## 3. From till rows to Magento products

- **Models and variants.** In fashion, one model comes in many sizes and colours. In Magento that's a configurable product with a simple product for each variant. The till has a row per variant, so group the rows into models by the model code.
- **Attributes.** Size, colour and brand are lists of options in Magento, and an option has to exist before a product can use it. Create the missing ones first, and map different spellings of the same thing to one option.
- **Categories.** The till's product groups rarely match the menu of the online store. Keep a mapping table the team can edit, and put products without a mapping in a holding category. Don't guess.
- **Decide what the file owns.** The file sets stock, prices and the basic attributes. Descriptions and photos added in Magento must survive the next upload.

## 4. Writing to Magento

- **Use the REST API, not the database.** Then Magento keeps its own indexes and caches in order.
- **Save by SKU.** Magento's product endpoint saves by SKU, so the same call creates a new product or updates an existing one.
- **Stock has its own endpoint.** `POST /V1/inventory/source-items` sets the quantity for a SKU at a source, which is Magento's word for a place that holds stock.
- **Big files in bulk.** Thousands of rows shouldn't become thousands of slow calls in a row. Magento has bulk endpoints that take many items in one request and work through them on its message queue.
- **In the background.** The upload answers at once. A queue job does the work and shows how far it is.

## 5. Safe to upload twice

- **The same file twice changes nothing.** Compare each row with what the store already has and send only the differences.
- **Keep every file,** with who uploaded it and what it changed. When a price is wrong on the site, you can find the file and the row it came from.
- **A result after every upload:** what was done, what was skipped and what failed, with reasons a shop manager can read.

## The checklist

- The export written down: one row per variant, fixed columns, barcodes as text.
- The whole file checked before anything is written.
- A summary to confirm, and a stop for files that look wrong.
- Rows grouped into models, options and categories mapped.
- Clear rules for what the file may overwrite.
- Writes through Magento's API, in bulk and in the background.
- Every file kept, with what it changed.

If your shop's till knows your products and your online store still gets them typed in by hand, send me one export file and I'll tell you what it takes to connect the two.

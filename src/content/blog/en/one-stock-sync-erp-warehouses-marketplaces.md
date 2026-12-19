---
title: "One stock number for every channel: syncing ERP, warehouses and marketplaces"
description: How to stop overselling when one product sells in your own store and on several marketplaces at once, with one source of truth, a sellable quantity per channel and a nightly check.
date: 2026-12-18
period: December 2026
tags: Magento 2, ERP, Inventory, Marketplaces, Farfetch, Miinto, Integrations
---

A fashion retailer I work with sells hundreds of thousands of SKUs from several warehouses, through its own Magento store and through marketplaces such as Farfetch and Miinto. When I joined, stock was updated by hand. Now it syncs on its own, and nobody copies numbers between systems.

The problem is common to every shop that sells in more than one place. The same jacket in size M can be bought in your store, and on two marketplaces within the same minute. If every channel keeps its own idea of how many are left, sooner or later two people buy the last one. One of them gets a cancellation email, and marketplaces keep score of those.

This post is how I think about stock sync: what to treat as the truth, what number each channel should see, and how to catch the mistakes that slip through anyway.

## 1. Pick one source of truth

Stock has to live in exactly one place. Every other system reads from it and reports sales back to it. For most retailers that place is the ERP or the warehouse system, because that's where goods are received, counted and shipped.

The store and the marketplaces are not the truth. They hold a copy that's a few seconds or minutes old. Once everyone agrees on that, most arguments about "which number is right" go away.

## 2. Know what "available" means

The number a customer should see is not the number on the shelf. A simple version:

> **sellable = on hand − reserved − safety buffer**

- **On hand** is what the warehouses report, summed over the warehouses that ship to that customer.
- **Reserved** is what's already sold but not yet shipped. Magento 2 tracks this with reservations: an order lowers the sellable quantity straight away, before the warehouse picks anything.
- **Safety buffer** is a few units you keep back, so that a sale on one channel has time to reach the others before the last unit goes twice.

The buffer can differ per channel. A marketplace that punishes cancellations hard, or that only takes updates every so often, gets a bigger buffer. Your own store, which sees its own orders instantly, can sell down to zero.

## 3. Send changes, and the full picture now and then

There are two ways to move stock between systems, and you need both:

- **Changes (deltas).** When stock moves, send only that SKU's new number. Fast and small, so channels stay close to real time.
- **Full snapshots.** Now and then, send the sellable quantity of every SKU. Slow, but it repairs anything a lost or out-of-order change left wrong.

Changes alone drift: one missed message and a SKU stays wrong until it sells again. Snapshots alone are too slow for a busy catalogue. Together, changes keep things fresh and snapshots keep them honest.

With hundreds of thousands of SKUs, full snapshots also need care. Send them in batches, respect each marketplace's rate limits, and don't send a SKU that hasn't changed if the channel supports partial updates.

## 4. Let each channel speak its own language

Every marketplace wants stock in its own format, on its own schedule, through its own API or feed. Some take a file every so often, some take API calls per SKU. A feed manager such as Koongo can sit in the middle and turn one product feed into many marketplace formats, which saves you from writing every integration yourself.

Whatever sits in the middle, keep the rule from step 1: the feed is built from the source of truth, and marketplace orders flow back to it. A marketplace order should reserve stock the same way an order in your own store does.

## 5. Plan for the sale you couldn't stop

Even with buffers, two channels will sometimes sell the same last unit. Decide in advance what happens:

- Which channel's order wins (usually the first one received by the source of truth).
- Who gets told, and how fast, so the losing order is cancelled or sourced from another warehouse before the customer waits days.
- How you log it, so you can see whether one channel oversells more than the others and needs a bigger buffer.

A rare oversell you handle well is fine. An oversell nobody notices for a week is how sellers get penalised by marketplaces.

## 6. Check every night

Once a day, compare the sellable quantity in the source of truth with what each channel actually shows. Any SKU that differs goes on a short report, and the next snapshot fixes it. It's the same idea as reconciling payments: boring to build, and it finds the problems nobody reported.

## The checklist

- One system owns stock, usually the ERP or warehouse system. Everything else holds a copy.
- Channels see the sellable quantity: on hand minus reserved minus a buffer.
- Buffers per channel, bigger where cancellations hurt more.
- Changes in near real time, plus full snapshots on a schedule.
- Marketplace orders reserve stock like your own store's orders.
- A plan for the oversell that gets through, and a nightly comparison.

If your stock still moves by spreadsheet, or a marketplace keeps cancelling orders you couldn't fill, send me how your systems connect today and I'll tell you where the numbers drift apart.

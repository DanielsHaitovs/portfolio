---
title: "One purchase, five tracking sources: who gets the commission?"
description: In an affiliate programme, store webhooks, Google Tag Manager, coupon codes, report uploads and the billing provider all feed one purchase event, deduplicated by order ID, with first-promoter attribution and self-purchase blocking.
date: 2026-12-19
period: December 2026
tags: Own product, Affiliate, Attribution, Webhooks, Google Tag Manager, PostgreSQL
---

In [the affiliate programme I built for a group of online stores](/blog/affiliate-programme-for-a-group-of-stores), a promoter earns commission on the customers they bring. That sentence hides the hardest question in the whole system: how do you know which purchase came from which promoter?

No single source knows. So the programme listens to five and merges what they say into one purchase, identified by its order ID. Then two rules decide the commission: the first promoter keeps the customer, and nobody earns on their own purchases.

## Five sources, each half blind

- **Store webhooks.** The store reports every order, server to server. It's reliable and has the real amounts. But the store only knows about the promoter if the link's code was saved on the order.
- **Google Tag Manager.** A tag in the browser sees the visit arrive through a promoter's link and sees the purchase page. It's the best witness of the click, and the easiest to lose: ad blockers and refused cookies switch it off.
- **Coupon codes.** A promoter's code typed at the checkout arrives with the order whatever device the customer used. It only works for customers who use the code.
- **Report uploads.** A file of orders exported from a store and uploaded by hand. It's slow, but it covers stores and periods the automatic sources missed, and it's how corrections get in.
- **The billing provider.** It knows whether the money actually arrived, and later whether it went back.

Each one alone misses purchases. Together they miss very few. But now the same purchase arrives up to five times.

## One purchase, however many times it's reported

The order ID is the one thing every source has, so purchases are deduplicated by order ID. This is how I'd make that hold in any system like it:

- **Let the database enforce it.** A unique key on store and order ID. Then it doesn't matter in which order the reports arrive, or whether two arrive in the same moment.
- **The first report creates the purchase.** Every later report for the same order adds to it.
- **Each source adds what it knows.** The browser tag adds the click, the webhook the amounts, the coupon the code, billing the payment.
- **Keep every report** as it arrived, next to the merged purchase. When a promoter asks why a purchase is or isn't theirs, the answer is in those reports.
- **Decide who wins a disagreement.** If the browser says 100 and the billing provider says 90, the money is right. Write that order of trust down once, in code.

The same idea is behind the [callback inbox](/blog/callback-inbox-for-payment-providers) I built for a payment gateway.

## The first promoter keeps the customer

A customer can meet two promoters. They click one promoter's link in March and use another's coupon in May. Who is paid?

In this programme the answer is first-promoter attribution: the promoter who first brought a customer keeps that customer. Later links and codes from other promoters don't move them.

Other programmes choose differently, and "last click wins" is common. What matters is that the rule is one sentence, that it's applied by the system and not by a person, and that a promoter can see why a purchase went the way it did.

## No commission on your own orders

A promoter who buys through their own link is collecting a discount, not bringing a customer. The programme blocks self-purchases.

The check compares the buyer with the promoter. A good place for it is the moment the purchase is merged. Keep a blocked purchase and mark it with the reason. Don't delete it, because a block is a decision someone may ask about.

## What this buys

- **Promoters are paid for what they brought,** even when one tracking method failed.
- **Stores never pay twice** for one order.
- **Every commission has an explanation:** these reports, this rule, this promoter.

## The checklist

- More than one source for purchases, because each one is half blind.
- One purchase per store and order ID, enforced by the database.
- Every incoming report kept as it arrived.
- An order of trust between sources for amounts.
- One written attribution rule, applied by the system.
- Self-purchases blocked, kept and explained.

If your tracking, your store and your payment provider report three different numbers for the same month, send me how each of them counts and I'll tell you how I'd bring them to one.

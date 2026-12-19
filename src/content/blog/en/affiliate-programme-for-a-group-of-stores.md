---
title: "An affiliate programme for a group of online stores"
description: A promoter programme for a client's group of online stores, where people apply, get one link per store and earn commission on the customers they bring, built on NestJS, Next.js and PostgreSQL.
date: 2026-12-19
period: December 2026
tags: Own product, Affiliate, NestJS, Next.js, PostgreSQL, E-commerce
---

A client runs a group of online stores and wanted other people to bring customers to them, for a commission. I built the programme for that: promoters apply, get one link per store and earn commission on the customers they bring.

It covers the whole route, from the application form to the monthly payout per store, and it's built on NestJS, Next.js and PostgreSQL.

## How it works

1. **A person applies** to become a promoter.
2. **Once accepted, they get one link per store.** One promoter can work for several stores in the group, with a separate link for each.
3. **A customer follows a link and buys.** The purchase is recorded and tied to the promoter who brought that customer.
4. **Commission is held** for a set number of days.
5. **Each month, every store gets a statement** of what it owes its promoters.
6. **Payouts are made per store.**

Two parts of this deserve their own posts, because that's where the difficult decisions are:

- [Who gets the commission?](/blog/affiliate-attribution-five-tracking-sources) One purchase can be reported by five different sources. They are merged into one, and one promoter is credited.
- [From hold to payout.](/blog/affiliate-commission-from-hold-to-payout) What happens to a commission between the purchase and the money leaving the account.

## What a group of stores changes

An affiliate programme for one store is a known problem. A group of stores adds a twist: the promoter is shared, the money is not.

- **One account for the promoter** is the friendly choice: apply once, sign in once and see every store in one place.
- **Everything else per store.** Links, purchases, commission, statements and payouts belong to a store. Each store pays for the customers it received and never for another store's.

That split has to be in the data model from the first day. Adding "per store" to a system that was built for one store means touching every table.

## Decide these before building

Most of an affiliate programme is rules, and the rules are business decisions. A developer can't guess them, and the software can't be finished without them.

- **Who may join?** Anyone, or only people who apply and are accepted? An application step keeps out the accounts that exist only to collect commission on their own orders.
- **What counts as a sale?** The order as placed, or the order as paid? Before or after discounts and delivery costs?
- **Whose customer is it?** If two promoters send the same customer, one of them gets the commission. The rule has to be written down before the first argument about it.
- **When is commission earned?** A customer can return the order. Paying out before the return period is over means asking for money back later.
- **What does the promoter see?** Their clicks, their purchases, their held and released commission and their statements. A promoter who can check their own numbers asks far fewer questions and trusts the programme more.

## What makes it work

Promoters put in their effort first and are paid later. They'll only keep doing that for a programme they believe. So the technical quality that matters most here isn't speed. It's that the numbers are right, can be explained and never change silently.

That means every purchase is recorded once, every commission can be traced back to the purchase and the rule that produced it, and every correction is a new entry and not an edit.

## The checklist

- One promoter account, with links, commission and payouts per store.
- An application step before anyone gets a link.
- Written rules for what a sale is and whose customer it is.
- Commission held until the return period is over.
- A screen where promoters can check every number themselves.
- Records that are added to and never quietly changed.

If you're thinking about an affiliate or referral programme for your store, send me how you'd like it to work and I'll tell you which decisions to make first.

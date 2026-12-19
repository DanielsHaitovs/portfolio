---
title: "Affiliate commission from hold to payout"
description: In an affiliate programme, commission is held for a set number of days, then goes into monthly statements per store, with small amounts carried over and payouts that can't be cancelled and sent at the same time.
date: 2026-12-19
period: December 2026
tags: Own product, Affiliate, Payouts, PostgreSQL, NestJS, Money
---

In [the affiliate programme I built for a group of online stores](/blog/affiliate-programme-for-a-group-of-stores), working out who earned a commission is half the job. The other half is getting that money to the promoter correctly, once, and at the right time.

The programme does it in four steps:

- **Commission is held** for a set number of days.
- **Then it goes into a monthly statement,** one per store.
- **Small amounts are carried over** to the next month.
- **A payout can be cancelled or sent, never both.**

Here is why each step exists, and how I'd build each of them.

## 1. The hold

A purchase isn't final on the day it's made. The customer can return it, or the payment can be reversed. Commission paid on day one would have to be asked back on day ten, and nobody enjoys that conversation.

So commission starts as held. The number of days is a setting, and it should be at least as long as the store's return period.

- **A refund during the hold cancels the commission.** Nothing was paid, so there's nothing to recover.
- **A scheduled job releases commissions** whose hold has passed. Releasing depends only on the date and the state of the purchase, so running the job twice changes nothing.
- **The promoter sees both numbers:** held and released. A held amount with a date is something a promoter can plan with.

## 2. A statement per store, per month

Released commissions are collected into a statement once a month. In a group of stores, each store has its own, because each store pays for its own customers.

- **A statement is a fixed list.** It names every commission in it. Once it's issued it doesn't change. A late correction goes into next month's statement as its own line.
- **Every commission is in exactly one statement.** Mark it at the moment it's included, in the same transaction that creates the statement, so it can't appear in two.
- **The promoter can open it** and follow every line back to a purchase.

## 3. Small amounts wait

Paying out a few cents costs more in fees and bookkeeping than it's worth. So a statement below a minimum amount isn't paid. It's carried over and added to the next month, until the total is worth sending.

Two things to get right:

- **Carried over is not lost.** Show the amount to the promoter as waiting, with the minimum next to it.
- **Carry the lines, not only the sum.** Next month's statement should still show which purchases the amount came from.

## 4. Cancel or send, never both

A payout is the moment money leaves. Two things can happen to a payout that is ready: someone sends it, or someone cancels it. If both happen at the same moment, the money is gone and the system says it was cancelled.

The fix is to let the database decide who was first. Each action is one statement that only succeeds from the right state:

```sql
UPDATE payouts
SET status = 'sending'
WHERE id = :id
  AND status = 'ready';
```

Cancelling is the same statement with `'cancelled'`. Whichever runs first changes the row. The other finds no row in the `ready` state and does nothing. The table and column names are an example, not the programme's own.

Three more rules for the payout itself:

- **Send with a key.** Give the payment provider a unique key for each payout, so a retry after a timeout can't pay twice.
- **Finish in two steps.** `sending` becomes `paid` only when the provider confirms. A payout stuck in `sending` is a case for a person, not for an automatic retry.
- **Money in whole cents.** Amounts are integers. Rounding happens once, at a point you chose, and the cent that's left over goes somewhere on purpose.

## 5. Add, never edit

Every step above adds a record: commission created, released, included in a statement, paid, reversed. Nothing is overwritten.

That's what makes the programme explainable. For any payout you can list the statements behind it, the commissions behind those and the purchases behind those. When a promoter and a store disagree, that list settles it.

## The checklist

- Commission held at least as long as the return period.
- A release job that is safe to run twice.
- Monthly statements per store that don't change once issued.
- Every commission in exactly one statement.
- A minimum payout, with small amounts carried over and visible.
- State changes that only succeed from the right state.
- A unique key on every payment sent.
- Whole cents, and records that are only added to.

If your system pays people, whether they're partners, sellers or promoters, and you're not sure it could never pay twice, send me how a payout travels today and I'll tell you where I'd look.

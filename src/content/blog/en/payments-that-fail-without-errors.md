---
title: "Paid, but no order: fixing payments that fail without errors"
description: Why payment webhooks get lost or processed twice, and how a callback inbox, a dead-letter queue and a nightly check keep orders and payments in step.
date: 2026-12-18
tags: Webhooks, Stripe, Payments, BullMQ, Redis, Inbox pattern, Dead-letter queue
---

Some of the worst checkout bugs never show up as an error. The customer pays, the bank takes the money, and then one of three things happens:

- No order appears in the store or the ERP.
- The order appears twice and ships twice.
- The order stays "pending payment" forever, and someone cancels it.

The logs look clean, because nothing crashed. Almost every time, the cause sits in the same place: the message the payment provider sends to say "this payment succeeded". Stripe calls it a webhook, other providers call it a callback or a notification. This post is about making that message impossible to lose.

## Why the message goes wrong

Card payments often confirm while the shopper is still on your page. Bank payments, wallets and local methods like iDEAL or BLIK confirm later, and your system learns the result from the provider's message. That message can fail in a few ordinary ways:

- **Your endpoint is slow.** It verifies the payment, creates the order, calls the ERP, sends an email, and only then answers. The provider gives up waiting, marks the delivery as failed and sends it again later. Now the work runs twice.
- **Your endpoint is down.** A deploy, a crashed container or an expired certificate. Stripe retries for up to three days in live mode, but a provider with a shorter retry window, or an endpoint that's down longer, means a lost payment.
- **Messages arrive out of order.** Stripe says plainly that it doesn't guarantee the order of events. If your code expects "created" before "succeeded", it will sometimes be wrong.
- **The same message arrives twice.** Providers send duplicates on purpose when they're not sure you got the first one. If your code isn't ready for that, you get double orders.

None of these are rare. On a busy store they happen every week.

## The fix: an inbox in front of your logic

The pattern I use is an **inbox**. The endpoint that receives the message does as little as possible, and the real work happens afterwards, in the background.

1. **Check the signature.** Make sure the message really comes from the provider, using the raw request body. Reject it otherwise.
2. **Store it.** Save the whole message in an inbox table, keyed by the provider's event ID. The ID column has a unique constraint.
3. **Answer at once.** Reply `200 OK`. The provider is done and won't retry.
4. **Process it in the background.** A worker picks up new inbox rows and does the actual work: mark the order as paid, sync the ERP, send the email. When it's done, it marks the row as processed.

The duplicate problem disappears at step 2: the second copy of a message hits the unique constraint and is simply acknowledged and ignored. The timeout problem disappears at step 3, because storing a row takes milliseconds. On a payment gateway I worked on, the inbox takes in 10 callbacks in under 3 ms, so the provider never waits.

```ts
// The endpoint: verify, store, answer. Nothing else.
app.post("/webhooks/stripe", rawBody, async (req, res) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers["stripe-signature"], secret);
  } catch {
    return res.status(400).end(); // not from Stripe
  }
  // ON CONFLICT DO NOTHING: a duplicate delivery is a no-op
  await db.query(
    "INSERT INTO inbox (event_id, type, payload) VALUES ($1, $2, $3) ON CONFLICT (event_id) DO NOTHING",
    [event.id, event.type, event],
  );
  await queue.add("inbox", { eventId: event.id }, { jobId: event.id });
  res.status(200).end();
});
```

## Don't trust the message, ask the provider

Because events can arrive out of order, the worker shouldn't rely on what the message says the state is. Treat the message as a signal that something changed, then fetch the current payment from the provider's API and act on that. If "payment succeeded" arrives before "payment created", it doesn't matter: the worker asks Stripe, sees the payment is paid, and moves the order forward.

The same rule applies inside your own system. Make the step that marks an order as paid safe to run twice: "set status to paid where status is pending" does nothing the second time.

## When processing keeps failing: a dead-letter queue

Sometimes the background work fails for a reason a retry won't fix: the ERP rejects the order, a product no longer exists, a bug. The worker should retry a few times with a growing delay, then stop and move the job to a **dead-letter queue**.

With BullMQ and Redis that is a retry setting plus a handler for jobs that ran out of attempts. What matters more is what happens next:

- Someone gets alerted when the dead-letter queue isn't empty.
- Each job keeps its error and the original message, so you can see what went wrong.
- After fixing the cause, you can replay the job, and because processing is safe to run twice, replaying is safe too.

A dead-letter queue turns "a payment silently got lost" into "one job is waiting for a person, with the reason attached".

## A daily check catches the rest

Even with an inbox, a message can be lost: an endpoint that was misconfigured for a day, or a provider outage. So I add one more safety net: a scheduled job that asks the provider for yesterday's successful payments and compares them with the orders in your system.

Any payment without an order, or an order still "pending" with a paid payment behind it, goes to the same alert as the dead-letter queue. This check is boring to build and catches the problems nobody noticed.

## The checklist

- The webhook endpoint verifies the signature, stores the message and answers within milliseconds.
- The inbox has a unique key on the provider's event ID.
- Processing runs in the background and is safe to run twice.
- The worker reads the current state from the provider's API, not from the message.
- Failed jobs retry with backoff, then land in a dead-letter queue that alerts someone.
- A daily job compares the provider's payments with your orders.

None of this is complicated, and none of it is visible to shoppers, which is the point. If your store has payments without orders, or orders that ship twice, send me the problem and a link and I'll tell you where it breaks.

*Stripe's retry window and ordering rules are from its [webhooks documentation](https://docs.stripe.com/webhooks), as of December 2026. Other providers have their own rules, so check theirs.*

---
title: "A callback inbox for payment providers"
description: Payment providers report results by calling your server, often in bursts, twice and out of order. An inbox stores every callback first and processes it later, so none is lost and none is handled twice.
date: 2026-12-19
period: Mid 2025
tags: NestJS, Payments, Callbacks, Webhooks, Redis, BullMQ, PostgreSQL, Performance
---

A payment isn't finished when the customer clicks "Pay". It's finished when the payment provider tells you the result, and it tells you by calling your server. That call is the callback, also known as a webhook.

At the fintech payment gateway I work on, I built a callback inbox: one place that takes in every provider callback the moment it arrives. It takes in 10 callbacks that arrive at the same time in under 3 ms.

This post is the pattern behind it. The SQL is an example to show the idea, not the gateway's real schema.

## Why callbacks are harder than they look

A callback endpoint looks like any other endpoint: read the request, update the payment, answer. The trouble is who's calling and when:

- **They come in bursts.** When a provider recovers from a hiccup, it sends everything it held back at once.
- **They come twice.** Providers repeat a callback when they aren't sure the first one arrived. A repeat must not pay out or ship twice.
- **They come out of order.** "Refunded" can arrive before "paid".
- **The provider is impatient.** Answer too slowly and it counts the call as failed and tries again, which adds load at the worst moment.
- **Some never come.** A callback can get lost on the way.

If the endpoint does the real work while the provider waits, every one of these becomes an incident. A slow database makes the answer slow, the provider retries, the retries make the database slower.

## 1. Do almost nothing in the request

The inbox splits the job in two: take the callback in now, process it later. While the provider waits, only three things happen:

1. **Check that it's real.** Verify the provider's signature on the raw body, exactly as received. Parsing the JSON and building it again changes the bytes, and the signature won't match. Compare signatures with a constant-time function such as `crypto.timingSafeEqual`.
2. **Store it.** One insert, with the body untouched.
3. **Answer.** A success code, straight away.

No payment is looked up, nothing is updated, nobody is notified. That's why the time to take in a callback can be counted in milliseconds, and why a burst doesn't hurt.

## 2. Let the inbox table stop duplicates

```sql
CREATE TABLE callback_inbox (
  id           bigserial   PRIMARY KEY,
  provider     text        NOT NULL,
  event_id     text        NOT NULL,
  body         text        NOT NULL,  -- exactly as received
  received_at  timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz,
  attempts     int         NOT NULL DEFAULT 0,
  UNIQUE (provider, event_id)
);

INSERT INTO callback_inbox (provider, event_id, body)
VALUES ($1, $2, $3)
ON CONFLICT (provider, event_id) DO NOTHING;
```

The unique key does the work. The same callback sent twice becomes one row, however close together the two copies arrive. If a provider sends no event ID, use a hash of the body.

Answer with success only after the row is stored. If storing fails, answer with an error, so the provider sends it again. Never say "got it" for something you don't have.

## 3. Process from a queue

Once a callback is stored, a job goes onto a queue. I use BullMQ on Redis. A worker picks it up and does the real work: find the payment, change its status, tell the merchant.

Two rules keep this safe:

- **Every step can run twice.** A worker can crash after doing the work and before recording that it did. The job then runs again, and the result must be the same as running it once.
- **The payment decides which changes are allowed.** A payment that is already "paid" doesn't go back to "pending" because an old callback showed up late. When the order of events is unclear, ask the provider's API for the current status and trust that.

## 4. Retry, then park it where people can see it

Processing fails sometimes: the database is busy, a merchant's system is down, the callback has a field nobody expected.

- **Retry with growing pauses**, so a short outage heals on its own.
- **After a fixed number of attempts, move the job to a dead-letter queue** and raise an alert. It stops blocking the rest, and a person looks at it.
- **Replay after the fix.** Because the original body is in the inbox, a callback can be processed again days later, exactly as it arrived. Without the inbox, it would be gone.

## 5. Measure the two halves separately

Two numbers tell you whether the inbox is healthy, and they're different numbers:

- **Time to take a callback in.** This is what the provider sees. It should stay flat when volume jumps.
- **Time until it's processed.** This is what the merchant and the customer feel. Watch the queue length and the age of the oldest unprocessed callback, and alert on both.

## 6. Don't rely on callbacks alone

For the callback that never arrives, run a scheduled check: find payments that have been waiting too long, ask the provider for their status, and feed the answer through the same processing as a callback. The inbox makes sure nothing you received is lost. The check covers what you never received.

## The checklist

- In the request: verify the signature on the raw body, store, answer. Nothing else.
- A unique key per provider and event, so repeats become one row.
- Success only after the callback is stored.
- Processing on a queue, in steps that are safe to repeat.
- Status changes guarded by the payment's own rules.
- Retries, a dead-letter queue, an alert and a way to replay.
- A scheduled check for payments whose callback never came.

If payments in your system get stuck, doubled or lost between the provider and your orders, send me how callbacks are handled today and I'll tell you where I'd look first.

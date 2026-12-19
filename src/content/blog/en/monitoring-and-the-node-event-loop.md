---
title: "Monitoring a payment gateway and tuning Node.js: Prometheus, Loki, the event loop and garbage collection"
description: Setting up monitoring with Prometheus and Loki at a fintech payment gateway, and using it to tune single-threaded JavaScript, from event loop lag, ticks and processes to garbage collector settings.
date: 2026-12-19
period: Early 2026
tags: NestJS, Node.js, Prometheus, Loki, Grafana, Event loop, Garbage collection, Performance, Monitoring
---

At the fintech payment gateway I work on, I set up system monitoring with Prometheus and Loki. Then I used what it showed to tune how the Node.js services run: the processes, the ticks and events on the event loop, and the garbage collector.

JavaScript runs on a single thread. That's what makes Node.js simple to reason about, and it's also why one slow function is everybody's problem. In a payment system, "slow" quickly turns into timeouts and failed payments.

This post is the method. The flags and numbers below are examples, not the gateway's settings.

## 1. One thread, in one minute

A Node.js process runs your JavaScript on one thread. Waiting for the database or the network happens outside that thread. When an answer comes back, the event loop hands it to your code, one callback at a time.

While one callback runs, nothing else does. No other request, no timer, no health check. A function that takes 200 ms to finish holds back every request that arrived in those 200 ms.

So the question for a busy Node.js service is not only "how fast is this request?" but "how long does anything keep the thread to itself?"

## 2. Measure the loop before you touch it

Prometheus collects numbers over time. For Node.js, the `prom-client` library gives the important ones with one call:

```ts
import { collectDefaultMetrics, register } from "prom-client";

collectDefaultMetrics();
// serve `await register.metrics()` on /metrics for Prometheus to scrape
```

The ones I watch first:

- **Event loop lag** (`nodejs_eventloop_lag_seconds` and its `p99` version). How late callbacks run. This is the single best health number for a Node.js process.
- **Garbage collection time** (`nodejs_gc_duration_seconds`, split into minor and major). How long the thread was paused to free memory.
- **Heap size**, used against the limit.
- **Request duration** per route, as p95 and p99, not as an average.

Put them on one Grafana dashboard, next to each other. When response times jump and event loop lag jumps with them, the problem is inside the process. When response times jump and the loop is calm, look at the database or a provider.

## 3. Logs you can search

Metrics tell you that something happened. Logs tell you what. Loki stores the logs and Grafana shows both on the same timeline, so you can go from a spike on a chart to the log lines of that minute.

What makes logs useful later:

- **One JSON line per event**, with the request ID and the transaction ID in it, so one payment can be followed across services.
- **Few labels.** Loki indexes labels, not the text. Service, environment and level are good labels. An ID is not: every new value creates a new stream. Search for IDs inside the lines.
- **No card data and no personal data** in logs. Ever.

## 4. Find what blocks the loop

When lag is high, something is holding the thread. The usual suspects:

- Parsing or building very large JSON.
- Synchronous calls: `...Sync` file functions, synchronous hashing or encryption.
- Loops over big lists, and regular expressions on long strings.
- Logging huge objects.

A CPU profile (`node --cpu-prof`) shows which function it is. The fixes are usually plain: do less, do it in pieces, or move it out of the request into a background job or a worker thread.

## 5. Ticks, promises and immediates

Not everything scheduled "for later" waits the same way:

- **`process.nextTick` and promise callbacks** run before the event loop moves on. Code that keeps scheduling more of them never lets I/O through.
- **`setImmediate`** runs after the waiting I/O callbacks. That makes it the right tool for cutting long work into pieces.

```ts
import { setImmediate as yieldToLoop } from "node:timers/promises";

for (let i = 0; i < items.length; i++) {
  handle(items[i]);
  if (i % 1000 === 999) await yieldToLoop(); // let waiting requests run
}
```

The work takes the same time in total. But payments arriving in the meantime are answered between the pieces and don't queue up behind the whole job.

## 6. More processes, not a bigger one

One Node.js process runs JavaScript on one CPU core. A bigger server doesn't make it faster. More processes do:

- **Several small copies** of a service behind a load balancer use the cores you pay for, and one slow request only delays the others in its own process.
- **Separate processes for separate kinds of work.** The API that answers requests and the workers that run background jobs shouldn't share an event loop, or a heavy job slows down every request.

## 7. Garbage collector settings

V8, the engine inside Node.js, frees memory in two ways. Short-lived objects are cleaned up often and quickly. Long-lived objects sit in the "old space", and cleaning that is rarer and takes longer. Both pause your code.

Two settings matter most:

- **`--max-old-space-size`** (in MiB) sets how large the old space may grow. In a container, set it below the container's memory limit, so V8 cleans up before the system kills the process. Node's own documentation suggests 1536 on a machine with 2 GiB.
- **`--max-semi-space-size`** (in MiB) gives short-lived objects more room. A service that creates many small objects per request can spend less time collecting with a larger value, at the cost of more memory.

Change one setting at a time, run the same load test before and after, and compare GC time and p99 response time. If the heap still grows after every major collection, that's a memory leak, and no flag fixes a leak.

## The checklist

- Event loop lag, GC time, heap and p99 request time on one dashboard.
- JSON logs with request and transaction IDs, few labels, no sensitive data.
- A CPU profile before guessing what blocks the loop.
- Long work cut into pieces with `setImmediate`, or moved to a job or worker.
- Several small processes, with API and background work apart.
- Heap limits set on purpose, one change at a time, measured.

If your Node.js service is fine on a quiet day and falls over under load, send me what you see and I'll tell you where I'd look first.

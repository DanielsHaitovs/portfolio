---
title: "From 20 seconds to 0.4: fixing a slow query on a 4-million-row table"
description: How I find the query that makes a back office slow, read the plan in PostgreSQL, add the index that fits it and put a cache in front, without guessing.
date: 2026-12-18
period: Early 2025
tags: PostgreSQL, Performance, Indexes, Redis, Caching, NestJS
---

At a payment gateway I worked on, one database query took about 20 seconds. The table under it had around 4 million rows and kept growing. After indexes and a cache, the same query took 0.4 seconds.

There was no clever trick in it. Slow queries on tables of a few million rows almost always have the same few causes, and finding them is a routine you can follow. This post is that routine. The SQL below is an example to show the steps, not the gateway's real schema.

## 1. Find the query that is actually slow

"The back office is slow" is a feeling, not a fault. Before changing anything, get a list of the queries that cost the most time.

In PostgreSQL, the `pg_stat_statements` extension does this. It records every query shape with how often it ran and how long it took in total:

```sql
SELECT calls,
       round(total_exec_time) AS total_ms,
       round(mean_exec_time)  AS mean_ms,
       query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;
```

Sort by total time, not by the slowest single run. A 200 ms query that runs 50,000 times a day hurts more than a 20 s report that runs twice.

## 2. Read the plan, not the code

Once you have the query, ask PostgreSQL how it runs it:

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, amount, status, created_at
FROM transactions
WHERE merchant_id = 42
  AND status = 'settled'
ORDER BY created_at DESC
LIMIT 50;
```

`ANALYZE` runs the query for real and shows the time spent in each step. `BUFFERS` shows how much data it read. Three things to look for:

- **Seq Scan on a big table.** PostgreSQL reads all 4 million rows to find 50.
- **A Sort step with lots of rows.** It finds every matching row, sorts them all, then throws most away because of `LIMIT`.
- **Estimated rows far from actual rows.** The planner guessed wrong, often because statistics are old. `ANALYZE transactions;` refreshes them.

Do this on a copy of production data, or on production with care. A plan on a test database with 1,000 rows tells you nothing about 4 million.

## 3. Add the index that matches the query

An index helps only if it matches how the query filters and sorts. For the example above, the useful index is:

```sql
CREATE INDEX CONCURRENTLY idx_transactions_merchant_status_created
  ON transactions (merchant_id, status, created_at DESC);
```

The order of the columns matters. Columns compared with `=` go first, the column you sort by goes last. With this index PostgreSQL jumps straight to the right merchant and status, reads the rows already in date order, and stops after 50. No full scan, no big sort.

A few rules that save time:

- **One good composite index beats three single-column ones.** PostgreSQL can combine indexes, but rarely as well as one that fits.
- **Don't wrap the column in a function.** `WHERE lower(email) = …` or `WHERE created_at::date = …` can't use a plain index on that column. Change the query, or index the expression.
- **Use a partial index when most rows don't matter.** If the screen only shows pending transactions, `CREATE INDEX … WHERE status = 'pending'` is smaller and faster.
- **Build it with `CONCURRENTLY` on a live table.** A normal `CREATE INDEX` blocks writes while it builds. `CONCURRENTLY` doesn't, but it can't run inside a transaction, so check how your migration tool runs it.
- **Every index slows writes a little.** On a payment table that takes inserts all day, add the indexes your slow queries need and drop the ones nothing uses (`pg_stat_user_indexes` shows which).

Then run `EXPLAIN (ANALYZE, BUFFERS)` again. If the plan still shows a scan or a big sort, the index doesn't match the query yet.

## 4. Check how the page asks for data

Some slow queries are slow because of how the screen asks, not the database:

- **Offset pagination.** `OFFSET 100000 LIMIT 50` still reads and drops 100,000 rows. Paging by the last seen value (`WHERE created_at < :last LIMIT 50`) stays fast on page 2,000.
- **Counting everything.** `SELECT count(*)` over millions of rows on every page load is expensive. Show "more than 10,000", or count in the background.
- **N+1 queries.** One query for the list, then one per row for details. ORMs like Prisma make this easy to do by accident. Load the related data in one query.

## 5. Put a cache in front of what doesn't change every second

Indexes make the query fast. A cache means most requests don't run it at all. With Redis, the usual pattern is cache-aside:

1. Look for the result in Redis under a key built from the query's inputs.
2. If it's there, return it.
3. If not, run the query, store the result with a time limit (TTL), and return it.

The hard part is not the code, it's deciding what can be stale. Totals on a dashboard can be 30 seconds old. A transaction's own status on its detail page shouldn't be cached at all, or should be cleared the moment it changes. Write that decision down per screen, so nobody adds a cache to the wrong one later.

## 6. Measure before and after, and keep measuring

Write down the time before you start and after each change. That number is what tells you a fix worked, and what you show the team or the client. Then keep `pg_stat_statements` and a slow-query alert running, because tables keep growing. A query that takes 0.4 s at 4 million rows won't stay there at 40 million if a new filter skips the index.

## The checklist

- Find the costly queries with `pg_stat_statements`, sorted by total time.
- Read the plan with `EXPLAIN (ANALYZE, BUFFERS)` on real data volumes.
- Add one composite index that matches the filter and the sort, built `CONCURRENTLY`.
- Fix how the page asks: no deep offsets, no full counts, no N+1.
- Cache what may be a little stale, with a TTL, and decide per screen.
- Measure before and after, and alert when it creeps back.

If your back office or API slows down as the data grows, send me the slow screen and I'll tell you where the time goes.

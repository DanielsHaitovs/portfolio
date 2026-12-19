---
title: "Generating millions of coupon codes with custom rules"
description: How to generate millions of unique coupon codes that are hard to guess and easy to type, in the background and without duplicates, and how to make sure each one is only used once.
date: 2026-12-19
period: Early 2024
tags: NestJS, Next.js, Marketing, Coupons, Performance
---

At a Dutch manufacturer I worked for, the marketing team needed coupon codes in very large numbers, each batch with its own rules. I built them an app with NestJS and Next.js that generates millions of codes and applies the team's custom rules to them.

The rules the team could set on a batch:

- the discount, as an amount or a percentage,
- the dates the codes are valid,
- how often a code can be used,
- the products or categories it counts for,
- the country or store it works in.

The same service also checked the codes when customers used them. The store asked the service, and the service gave the answer.

One coupon code is a string. A million of them is a small engineering problem: every code has to be unique, hard to guess, easy to type, and created without making the team wait or taking the server down. This post is how I'd approach that today. The code and SQL below are examples to show the idea, not the company's own.

## 1. Decide what a code looks like

A code that's hard to read gets typed wrong, and every wrong code is a customer who writes to support or leaves. A few rules make codes friendlier:

- **One case only.** Accept input in any case and store it in upper case.
- **No look-alikes.** Leave out `0` and `O`, and `1`, `I` and `L`. That leaves 31 characters.
- **Groups.** `K7QM-2XRD` is easier to read and type than `K7QM2XRD`.
- **A prefix per campaign**, if the team wants to recognise a code at a glance. The prefix adds no security, so the random part still has to be long enough.

## 2. Make the code space much bigger than the batch

The number of possible codes should be far larger than the number you hand out. If it isn't, someone can find valid codes by trying.

With 31 characters and 8 random positions there are about 850 billion possible codes. Hand out 5 million of them, and a random guess is valid about once in 170,000 tries. That's fine for a small discount when the checkout also limits attempts. For codes worth real money, use 10 positions. Then a guess hits about once in 160 million tries.

The random part must come from a cryptographic generator. In Node.js that's `crypto.randomInt`, not `Math.random`, whose output can be predicted:

```ts
import { randomInt } from "node:crypto";

const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // no 0, O, 1, I or L

function randomCode(length: number): string {
  let code = "";
  for (let i = 0; i < length; i++) code += ALPHABET[randomInt(ALPHABET.length)];
  return code;
}
```

## 3. Let the database guarantee uniqueness

Random codes do collide. In the example above, 5 million codes of 8 characters will contain about 15 duplicates on average. That's few, but one duplicate means two customers holding the same single-use code.

Checking each code against all earlier ones in application memory doesn't scale, and it breaks as soon as two jobs run at once. The database should be the judge:

- Put a **unique index** on the code column.
- Insert codes in **batches** of a few thousand rows, and tell the database to skip rows that already exist.
- Count how many rows went in, and **generate the shortfall** again until the batch is complete.

This way duplicates can't exist, whatever the application does.

## 4. Keep the rules next to the codes, not inside them

Rules are what make a batch useful for marketing: how much discount, from when until when, how often, on which products and in which country.

Store those rules once, on the batch, and let every code point to its batch. Don't encode the rules into the code itself. Then a mistake in a campaign is one update to the batch, and not a million codes to replace.

## 5. Generate in the background

Creating millions of rows takes minutes, and no web request should run that long. The request only creates the batch and puts a job on a queue. A background worker does the generation in chunks, records how far it is, and can pick up where it stopped if it's restarted.

For the team, this turns into a simple screen:

- A form for a new batch: how many codes, the format, the rules.
- A progress bar while it runs.
- A download when it's done, streamed straight from the database so the file never has to fit in memory.

## 6. Make redeeming safe

Generating is half the job. The other half is checking a code when a customer uses it.

When your own service does that check, the store platform never has to hold millions of codes. The checkout sends the code and the cart, and the service answers with the discount or with the reason it said no: not valid yet, expired, wrong country, nothing in the cart that the code counts for.

The dangerous moment is the use itself. At checkout, two requests with the same code can arrive in the same moment. If the application first reads "not used yet" and then writes "used", both can pass.

Do it in one statement, and let the database decide who was first:

```sql
UPDATE coupon_codes
SET redeemed_at = now(), order_id = :order_id
WHERE code = :code
  AND redeemed_at IS NULL;
```

If one row changed, the code was valid and is now used. If no row changed, it was wrong or already taken. A code that can be used several times works the same way: add one to its count of uses, but only while the count is below the limit.

Add a limit on attempts per customer and per IP address, so nobody can try codes by the thousand.

## The checklist

- Codes in one case, without look-alike characters, in groups.
- A code space far bigger than the batch, from a cryptographic random generator.
- A unique index, batch inserts that skip duplicates, and a top-up for the shortfall.
- Rules stored on the batch, not in the code.
- Generation as a background job with progress and a streamed download.
- One service that checks the rules and gives a clear reason when it says no.
- Redeeming in one atomic statement, with a limit on attempts.

If your marketing team is waiting on codes, exports or campaign tools that someone has to make by hand, send me what they need and I'll tell you how I'd build it.

---
title: "Where I started: testing big Magento stores"
description: How I began in 2019 as a QA engineer on large Magento projects such as Technodome and Champion, learned Magento 2 in my spare time, and what testing still teaches me.
date: 2026-12-19
period: 2019–2021
tags: Career, QA, Magento 2, E-commerce
---

I didn't start as a developer. In 2019 I joined a large e-commerce agency in Riga as a QA engineer, testing big Magento stores such as Technodome and Champion. Today I lead the architecture of a headless Magento store, and this is where that began.

## Learning how stores break

I learned the standard QA procedures and how to debug a problem down to the step that causes it. I tested big e-commerce projects such as Technodome and Champion, where a broken checkout or a wrong price costs real money within minutes.

Testing a store teaches you where it breaks. Not the happy path the demo shows, but the edge cases: the discount that stacks with another discount, the product that's in stock in one warehouse but not the other, the payment that succeeds after the customer has closed the tab.

## Learning Magento 2 in my spare time

In my spare time I learned Magento 2 itself. Testing told me what went wrong. I wanted to know why, and how to build it so it didn't. In 2021 that paid off, and I moved into development, building Magento 2 stores myself.

## What testing still teaches me

Starting in QA shaped how I build, and it's the part of my background I'd recommend most to any developer:

- **Reproduce before you fix.** A bug you can't reproduce isn't understood yet, and a fix for it is a guess.
- **Test the unhappy paths.** Refunds, duplicates, timeouts and out-of-stock items are where stores lose money.
- **Write it down so someone else can act.** A good bug report and a good pull request description are the same skill.
- **Trust checks, not confidence.** That's even more true now that AI writes a lot of code. Fast code still needs someone who knows how it breaks.

If you have a store that breaks in ways nobody can explain, that's still my favourite kind of problem. Send me what's happening and I'll tell you where I'd look first.

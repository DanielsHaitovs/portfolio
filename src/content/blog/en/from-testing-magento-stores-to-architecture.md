---
title: "From testing Magento stores to leading the architecture"
description: How I started in 2019 as a QA engineer on large Magento projects, learned Magento 2 in my spare time, and what testing still teaches me as a senior engineer.
date: 2026-12-18
tags: Career, QA, Magento 2, E-commerce
---

I didn't start as a developer. In 2019 I joined Scandiweb in Riga as a QA engineer, testing large Magento stores. Seven years later I lead the architecture of a headless Magento store and take on client work through my own company. This post is how I got from one to the other, and why the first step still matters.

## 2019: learning how stores break

At Scandiweb I learned the standard QA procedures: test plans, regression testing, writing bug reports a developer can act on, and debugging problems down to the step that causes them. I tested big e-commerce projects such as Technodom and Champion, where a broken checkout or a wrong price costs real money within minutes.

Testing a store teaches you where it breaks. Not the happy path the demo shows, but the edge cases: the discount that stacks with another discount, the product that's in stock in one warehouse but not the other, the payment that succeeds after the customer has closed the tab.

In my spare time I learned Magento 2 itself. Testing told me what went wrong. I wanted to know why, and how to build it so it didn't.

## 2021: building the stores myself

In 2021 I moved to development at 77Agency, part of the Jakala group. In one year I worked on three Magento 2 brand stores: B&B Italia, Scarpe&Scarpe and Aspesi. Multi-store setups, several themes, custom modules, admin extensions and third-party plugins adapted per brand.

This is where the QA years paid off first. I had seen which parts of a Magento store tend to fail, so I checked those first in my own work.

## 2022: headless commerce in the Netherlands

In 2022 I moved to the Netherlands within a month to join Goedgemerkt. I worked on their move from Magento to a headless platform: NestJS services for orders, customers, discounts and marketing, Amazon sales channels and B2B integrations, for 14 storefronts in 7 countries. Orders flowed from checkout to production with no manual steps.

That's where my work moved from inside one Magento store to the services and integrations between systems.

## Today: architecture, payments and my own products

Today I lead the architecture of PlazaFashionStore's headless Magento store, which I've worked on since 2023. Stock for hundreds of thousands of SKUs now syncs on its own across warehouses and marketplaces, where it used to be updated by hand. Since 2025 I've also worked on a fintech payment gateway, taking it from crash-prone to stable. One key query went from 20 seconds to 0.4.

Alongside client work I build my own products, and I work with AI tools every day. Claude and other models write, review and test with me, and nothing ships without my own review.

## What testing still teaches me

Starting in QA shaped how I build, and it's the part of my background I'd recommend most to any developer:

- **Reproduce before you fix.** A bug you can't reproduce isn't understood yet, and a fix for it is a guess.
- **Test the unhappy paths.** Refunds, duplicates, timeouts and out-of-stock items are where stores lose money.
- **Write it down so someone else can act.** A good bug report and a good pull request description are the same skill.
- **Trust checks, not confidence.** That's even more true now that AI writes a lot of code. Fast code still needs someone who knows how it breaks.

If you have a store or a platform that breaks in ways nobody can explain, that's still my favourite kind of problem. Send me what's happening and I'll tell you where I'd look first.

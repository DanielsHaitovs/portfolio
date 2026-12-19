---
title: "Automating Facebook campaigns for an online store"
description: A tool for a sales and marketing team that creates Facebook campaigns and ads, generates the discount codes for each campaign and shows the statistics per campaign, and how I'd build one on Meta's Marketing API today.
date: 2026-12-19
period: Early 2023
tags: NestJS, Next.js, Facebook (Meta), Marketing automation, E-commerce
---

At a Dutch manufacturer that sells online in seven countries, I was given the chance to automate the store's Facebook campaigns. I built a tool with NestJS and Next.js that the sales and marketing team used themselves. It did three things:

- **Created the campaigns and ads** on Facebook.
- **Generated the discount codes** for each campaign.
- **Showed the statistics** of each campaign, as reports.

The rest of this post is how I'd build such a tool today on Meta's Marketing API. The steps are general advice, not a description of the manufacturer's setup. Meta changes its API often, so check the current documentation before you copy a detail.

## 1. Describe the campaign once

Advertising on Meta has three layers. A **campaign** holds the objective. An **ad set** holds the budget, the schedule and the audience, for example a country. An **ad** holds what people see: the text, the image and the link.

A store that sells in several countries ends up building almost the same campaign again and again: the same promotion, another country, another language, another link. Done by hand in Ads Manager, that's an afternoon of copying, with a good chance of one wrong link.

So let the team fill in a campaign once, as a form: the promotion, the countries, the budget, the dates, and the text and image for each language. The tool turns that into the campaigns, ad sets and ads.

## 2. Create everything paused

The tool creates the objects through the API in order: campaign, ad sets, creatives, ads. A few details from Meta's documentation matter here:

- **`special_ad_categories` is required** on every campaign. For an ordinary product ad it's an empty list, but it has to be sent.
- **Only `ACTIVE` and `PAUSED` are valid when creating.** Create everything as `PAUSED`. A person checks the result in Ads Manager and switches it on. The tool takes over the typing, not the decision.
- **The budget lives in one place:** on the campaign or on its ad sets, not both.
- **Save every ID Meta returns** straight away, next to your own record of the campaign. If step three of five fails, the tool can continue from step three and doesn't create the first two again.

## 3. Discount codes for every campaign

Meta knows about impressions, clicks and spend. The store knows about orders and revenue. To put the two side by side, an order has to say which campaign it came from.

A discount code does that well. The customer types it at the checkout, so it arrives with the order whatever device they use. Tracking in the link alone loses everyone who sees the ad on a phone and orders later on a laptop.

- **Generated, never typed by hand.** The tool makes the codes when the campaign is created.
- **Every campaign has its own.** A code shared by two campaigns can't tell you which one worked.
- **Known to the checkout before the ad is live.** A discount code needs its rule in the store: what it gives, from when to when, and how often it can be used. Create it in the same step as the campaign.
- **Stored with the campaign,** so a report can go from an order to its campaign without guessing.
- **Easy to read and hard to mistype.** I wrote about [generating codes in bulk](/blog/generating-millions-of-coupon-codes) in another post.

A code only counts the customers who use it, so read those numbers as a minimum.

## 4. Statistics from both sides

A report per campaign needs two sources:

- **From Meta's Insights API:** impressions, clicks and spend, per campaign and per day.
- **From the store:** orders and revenue, per discount code.

Joined, they give the numbers a team actually asks for: cost per order and revenue for every euro spent, per campaign and per country.

Three things to know about the Insights API:

- **Big reports run as jobs.** You start one, poll until it's finished and then fetch the result. Nobody should wait for that in a browser, so fetch on a schedule and store the rows.
- **Recent numbers still change.** Meta's documentation says insights refresh every 15 minutes and don't change after 28 days. So fetch the last 28 days again every night, not only yesterday.
- **There are limits.** A response header tells you how much of your quota is used. Slow down before it reaches 100%.

And one rule for the report itself: Meta's count of purchases and the store's count of orders will never match exactly. When it's about money, the store's orders are the truth.

## 5. Access and upkeep

- **Use a system user,** not a person's login. In Meta's business settings a system user gets access only to the assets it needs, and the tool keeps working when someone leaves the company.
- **Keep the token on the server.** The browser talks to your API, and only your API talks to Meta.
- **Pin the API version.** Meta releases new versions and retires old ones, so plan the upgrade before it turns into an outage.
- **Log who did what:** which team member created which campaign through the tool, and what Meta answered.

## The checklist

- One form per campaign, turned into campaigns, ad sets and ads for every country.
- Everything created paused and switched on by a person.
- Every ID from Meta saved as soon as it arrives.
- Discount codes per campaign, generated by the tool and stored with the campaign.
- The codes created in the store before the ad goes live.
- Spend from Meta and orders from the store, joined per campaign.
- The last 28 days fetched again every night.
- A system user token kept on the server, and a pinned API version.

If your team builds the same campaigns by hand every month, send me one example and I'll tell you how much of it a tool can take over.

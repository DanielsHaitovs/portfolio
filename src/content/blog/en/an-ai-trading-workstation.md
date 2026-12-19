---
title: "An AI trading workstation where a human approves every order"
description: My own trading workstation. News feeds scored for sentiment by Claude, combined with technical indicators into buy, sell or hold suggestions, and strategies compared side by side, with a person approving every order.
date: 2026-12-19
period: December 2026
tags: Own product, AI, Claude, Trading, NestJS, Next.js, WebSockets
---

I built myself a trading workstation. It reads financial news as it's published, lets an AI model judge what each item means for a stock, combines that with price data and suggests what to do. It never trades on its own. A person approves every order.

This post is about the first half: turning news into a suggestion. The second half, sending orders to a broker safely, has [its own post](/blog/trading-safety-risk-limits-and-kill-switch).

## What it does

- **Reads news feeds** as items are published.
- **Scores each item with Claude:** is this good or bad news for the symbol, and how strongly? If the AI can't be reached, a simpler score based on keywords takes over.
- **Adds technical indicators** calculated from prices.
- **Suggests buy, sell or hold** from the two together.
- **Compares strategies** side by side on any symbol.
- **Sends orders to Interactive Brokers,** in simulator, paper or live mode, and only after a person has approved them.

It's built with NestJS, Next.js and PostgreSQL, uses the Anthropic SDK for Claude and WebSockets for live updates, and took 246 commits in two weeks.

None of this is financial advice, and it isn't a robot that makes money while you sleep. It's a tool that reads faster than I can and shows its reasoning. These are the rules I'd build any system like it on.

## 1. The AI reads. It doesn't trade.

A language model is good at one part of this job: reading a headline and an article and saying what it means. So that's the only part it gets.

- **Ask for a structure, not an essay:** the symbol, a score from negative to positive, a confidence and one sentence of reasoning.
- **Validate the answer** against a schema before using it. An answer that doesn't fit is thrown away, never patched.
- **Store the score with the article and the reasoning.** When a suggestion looks odd next week, you can see which news item moved it and why.

## 2. Always have a fallback

An API can be slow, down or over its limit at the exact moment the market moves. The pipeline shouldn't stop when that happens.

The workstation falls back to keyword scoring: a simpler method that looks for words that usually mean good or bad news. It's cruder, so a score should always say which method produced it. A weaker signal that's labelled honestly is better than no signal, and much better than a silent gap.

## 3. News alone is not a signal

A good headline about a stock that has already jumped is old news. That's why sentiment is combined with technical indicators, which describe what the price is actually doing.

A suggestion should show its parts: the news score, the indicators and how they were weighed. A person can only disagree with reasoning they can see.

## 4. Compare strategies before trusting one

A strategy is a set of rules: which signals, which thresholds, when to act. The workstation runs several on the same symbol and puts the results side by side.

Three things keep that comparison honest:

- **Count the costs.** A strategy that trades fifty times a day looks great until commissions are included.
- **Beware of a perfect fit.** Rules tuned until they explain the past perfectly usually explain nothing about tomorrow.
- **Practise without money first.** Simulator, then a paper account, and live only after both.

## 5. Live on the screen

Updates are pushed to the browser over WebSockets as they arrive. Nobody should have to press refresh to find out that the reason for a trade has changed.

## 6. A person approves every order

The last step is always a human one. The workstation prepares the order, shows a preview of it and waits. That's a decision about responsibility more than about technology, and it's the one rule I wouldn't remove.

## The checklist

- AI for reading and scoring, with structured and validated answers.
- A fallback that keeps working when the AI doesn't, labelled as such.
- Sentiment and price data together, with the reasoning visible.
- Strategies compared with costs included, tested without money first.
- Live updates pushed to the screen.
- A person between every suggestion and every order.

If you want AI to read a stream of text for your business, whether that's news, reviews or support tickets, and turn it into something a person can act on, send me what the stream looks like and I'll tell you how I'd build it.

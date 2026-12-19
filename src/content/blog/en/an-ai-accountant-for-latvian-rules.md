---
title: "An AI accountant that knows Latvian rules"
description: My own accounting assistant with integrated AI that suggests and advises on personal and company income and financial regulation, based on Latvian law, and what it takes to trust an AI with questions about money.
date: 2026-12-19
period: November 2026
tags: Own product, AI, Accounting, NestJS, Next.js, PostgreSQL
---

Working through my own company in Latvia means two sets of financial rules, the company's and the personal ones, and they change. So I built an accounting assistant with AI built in. It suggests and advises on personal and company income and on financial regulation, based on Latvian law.

## What it is

- **An accounting service with AI inside.** It supports both personal and company finances: it looks at income and gives suggestions and advice under Latvian rules.
- **It imports bank statements** from PDF, Excel and Word files. I wrote about that part in [a separate post](/blog/importing-bank-statements-pdf-xlsx-docx).
- **The data stays on the owner's machine.** It runs locally.
- **Sign-in needs an authenticator app.**
- **Built with** Next.js, NestJS and PostgreSQL, with unit tests and browser tests, and it runs in Docker.

It took 196 commits in six weeks, built [spec first, with AI agents](/blog/spec-driven-development-with-ai).

Building it made one question very concrete: when can you trust an AI with a question about money? These are the rules I'd give anyone building something similar.

## 1. Clean data before clever answers

An assistant can only advise on what it can see. If transactions are missing, doubled or in the wrong category, the advice is wrong and sounds right.

So the first job isn't AI at all. It's getting every transaction into one clean list: one format, no duplicates, and a balance that matches the bank's.

## 2. Code does the sums, AI does the words

A language model is good at explaining and at noticing things. It's not a calculator.

- **Every number that matters is calculated by ordinary code,** with tests: totals, percentages, what is owed and when.
- **The AI gets those numbers as facts** and explains them, compares them and suggests what to look at.
- **The answer shows which numbers it used,** so a wrong input is easy to spot.

## 3. The law is a source, not a memory

A model remembers law the way people remember it: roughly, and as it was some time ago. Rates and thresholds change, sometimes every year.

- **Give the model the rule itself,** with where it comes from and since when it applies. Ask it to answer from that text and to name it.
- **Keep rules as data with dates.** "From 1 January this rate applies" is a row in a table, not a sentence someone has to remember to change.
- **"I don't know" is a valid answer.** An assistant that says a rule isn't in its sources is worth more than one that always has an answer.

## 4. It suggests, the owner decides

Advice is shown with its reason and its source, and a person accepts it or doesn't. Nothing is filed, paid or sent by the assistant on its own.

A tool like this doesn't replace an accountant. It makes sure you arrive with the right questions, and with your numbers in order.

## 5. Private by design

Financial data is about as private as data gets, so the defaults are strict:

- **Local first.** The data lives on the owner's machine.
- **A code to get in.** Sign-in needs a code from an authenticator app.
- **Decide what the AI may see.** Send a question the smallest set of data it needs, not the whole history.

## The checklist

- All transactions in one clean list before any AI is involved.
- Sums by tested code, explanations by AI.
- Rules given to the model as dated sources, and named in the answer.
- "Not in my sources" allowed as an answer.
- Suggestions that a person accepts or rejects.
- Data on the owner's machine, behind a sign-in with an authenticator app.

If you're thinking about putting AI into a product that handles money or rules, send me what it should answer and I'll tell you where I'd draw the line between code and AI.

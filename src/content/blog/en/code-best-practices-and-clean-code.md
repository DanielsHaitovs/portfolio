---
title: "Best practices and clean code in a payment gateway"
description: Bringing code best practices to a fintech payment gateway's codebase, with lint and format rules, code review rules, module structure, naming, required tests, refactoring, documentation and design patterns.
date: 2026-12-19
period: Mid 2026
tags: Clean code, NestJS, TypeScript, Code review, Testing, Design patterns, Fintech
---

I work on a payment gateway at a fintech company in Riga. Earlier work there was about speed and stability: [a slow query](/blog/slow-query-20-seconds-to-400-ms), [a callback inbox](/blog/callback-inbox-for-payment-providers), [monitoring](/blog/monitoring-and-the-node-event-loop). This part was about the code itself.

"Clean code" can sound like a matter of taste. In a payment gateway it isn't. Code that is hard to read gets changed wrongly, and a wrong change here moves someone's money.

I brought in eight things:

- lint and format rules,
- code review rules,
- a module and folder structure,
- naming rules,
- required tests,
- refactoring of old code,
- documentation,
- design patterns.

Below is what each of them is for and how I'd set it up. The examples are general, not the gateway's own code.

## 1. Lint and format rules

Let a machine decide everything a machine can decide.

- **A formatter** ends every discussion about spaces and line breaks. Nobody reviews formatting again.
- **A linter with rules that catch real bugs.** In TypeScript, the valuable ones are about mistakes, not style: a promise nobody waits for, a value typed as `any`, a `switch` that misses a case. In payment code, a promise nobody waits for is a callback that reports success before the work is done.
- **Enforced, not suggested.** The rules run before a commit and again in CI. A failing rule blocks the merge.

## 2. Code review rules

A review is the last cheap moment to catch a mistake.

- **Small changes.** A change that can be read in fifteen minutes gets a real review. A huge one gets a tired "looks good".
- **A description that explains:** what changed, why, and how it was tested.
- **Review the behaviour.** The linter has already checked the style. The reviewer asks what happens when this runs twice, when the provider is down, when the amount is zero.
- **A second pair of eyes for money.** Changes to amounts, statuses or anything that talks to a provider get more than one reviewer.

## 3. Module and folder structure

Someone new should be able to guess where something lives.

- **Folders by business area,** not by technical layer: payments, providers, callbacks, merchants. Each one holds everything about its subject.
- **Clear doors between modules.** A module offers a small public interface, and nothing reaches past it into another module's internals.
- **One home per provider.** Every payment provider's integration is its own module behind the same contract. I wrote about that in [a post on payment methods](/blog/many-payment-methods-in-one-gateway).

## 4. Naming rules

Most of clean code is naming.

- **Words from the business.** `capturePayment` and `refundAmount` say what happens. `processData` and `handleStuff` say nothing.
- **One word per idea.** If "transaction", "payment" and "operation" mean the same thing in three files, sooner or later someone treats them as three things.
- **Statuses in one list.** A payment's states are defined in one place and used by name everywhere.
- **Units in the name.** `amountInCents` and `timeoutMs` prevent the kind of bug that is off by a factor of a hundred.

## 5. Required tests

"Required" means a change without tests isn't merged.

- **Test the rules about money first:** rounding, currencies, partial refunds, the same request arriving twice.
- **Test every provider integration against recorded answers,** including the ugly ones: timeouts, half-finished responses, a success that arrives after a failure.
- **A few end-to-end tests for the main routes:** one payment from request to callback.
- **A test for every fixed bug,** written before the fix, so the same bug can't come back quietly.

## 6. Refactoring old code

Old code that earns money deserves respect. It also has to change.

- **No big rewrite.** A rewrite throws away years of fixes for cases nobody remembers.
- **Tests first.** Before changing old code, write tests that pin down what it does today, including the odd parts. Then change it in small steps with the tests green.
- **Refactor where the work is.** Clean the part you have to touch for the next feature. Code nobody touches can wait.
- **Never mix the two.** A change either restructures code or alters behaviour. One that does both can't be reviewed.

## 7. Documentation

Documentation is for the questions people ask again and again.

- **A README per module:** what it does, how to run it, how to test it.
- **Decisions with reasons.** A short note for every important choice: what was decided, what else was considered and why. A year later, the "why" is the part nobody remembers.
- **Runbooks for incidents.** What to check and in which order when payments from one provider fail. Nobody thinks clearly in the middle of an incident.
- **API documentation generated from the code,** so it can't fall behind.

## 8. Design patterns

A pattern is a known answer to a problem that keeps coming back. It should remove code, not add ceremony. The ones that earn their place in a payment system:

- **An adapter per provider.** One interface for the gateway and one implementation for each provider, so the rest of the code doesn't know or care which one it's talking to.
- **A state machine for payments.** A payment can move from "authorised" to "captured", and never from "refunded" to "captured". Write the allowed moves down in one place and refuse everything else.
- **An inbox for callbacks.** Store first, answer fast, process afterwards, and never process the same one twice.
- **Idempotency keys.** The same request sent twice has the effect of one.
- **Retries with growing pauses, and a dead-letter queue** for what still fails, so nothing is lost and nothing is retried forever.

## What it adds up to

None of the eight is exciting. Together they decide what daily work feels like. When they're in place, a new developer finds things where they expect them, a review takes minutes and catches real problems, and a change to one provider can't break another.

## The checklist

- Formatter and linter enforced before commit and in CI.
- Small changes, with a description and a reviewer who checks behaviour.
- Folders by business area, one module per provider.
- Names from the business, one word per idea, units in the name.
- No merge without tests, and a test for every fixed bug.
- Old code pinned down by tests before it's changed.
- A README per module, decisions with reasons, runbooks for incidents.
- Patterns where they remove code: adapter, state machine, inbox, idempotency, retries.

If your codebase has reached the point where every change is a risk, send me what it's built with and I'll tell you where I'd start.

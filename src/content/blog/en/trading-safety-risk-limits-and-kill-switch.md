---
title: "Trading safely through a broker API: risk limits, order preview and a kill switch"
description: Connecting my trading workstation to Interactive Brokers in simulation, paper and live modes, with risk limits, order preview, a kill switch and an audit log, so software that can spend real money can't do it by accident.
date: 2026-12-19
period: December 2026
tags: Own product, Trading, Interactive Brokers, REST API, Risk management, NestJS
---

My [trading workstation](/blog/an-ai-trading-workstation) can send orders to Interactive Brokers over its REST API. Software that can spend real money needs a different level of care than software that shows a chart.

The workstation has three modes, simulator, paper and live. Between a suggestion and the market it has risk limits, an order preview, a kill switch and an audit log, and a person who approves every order. This is what each of them is for, and how I'd build them.

## 1. Three modes behind one interface

- **Simulator:** orders are filled by a simulation. No money and no broker account is at risk.
- **Paper:** the broker's practice account. Real API, real market data, pretend money.
- **Live:** real money.

The rest of the system talks to one interface, "place this order", and an adapter for each mode does the work. Nothing else in the code knows which mode is active, so nothing else can behave differently in live than it did in testing.

Two rules go with that. The current mode is visible on every screen. And switching to live is a deliberate act, never a default.

## 2. Risk limits on the server

Limits are the rules that hold even when everything else is wrong: the strategy, the data, or the person at the keyboard. Typical ones:

- the largest value of a single order,
- the largest position in one symbol,
- the most that can be lost in a day before trading stops,
- which symbols may be traded at all.

They are checked on the server before every order, not in the browser. An order that breaks a limit is refused with the name of the limit, and that refusal is logged.

## 3. Preview before sending

Interactive Brokers' API can preview an order without placing it (`POST /iserver/account/{accountId}/orders/whatif`). The answer includes the commission, the effect on margin and any warning the broker has.

Show that to the person before they approve. "Buy 100 shares" and "buy 100 shares, this costs this much in fees and uses this much of your margin" are different decisions.

## 4. Answer the broker's questions

The same API sometimes answers an order with a question instead of a confirmation: a message that has to be confirmed before the order is accepted. Those messages can be switched off so everything goes straight through.

I'd rather show them. They are the broker saying "are you sure?", and the person approving the order should be the one who answers.

## 5. Never the same order twice

A request times out. Did the order go through or not? Sending it again without knowing is how one order becomes two.

- **Give every order your own ID** before sending it. The broker's API has a field for it.
- **After a timeout, ask before retrying.** Look up the order by that ID and see what state it's in.
- **One order at a time per account,** until the broker has fully acknowledged the previous one. The broker's documentation asks for this too.

## 6. A kill switch

One control that stops everything: cancel all open orders and refuse new ones until someone switches trading back on.

- **It must work when other things don't.** Keep its code path short and separate from the strategy logic.
- **It can trip itself.** Reaching the daily loss limit should have the same effect as pressing the button.
- **Test it.** A kill switch that has never been pressed is a hope, not a control.

## 7. An audit log

Every suggestion, approval, order, broker answer, refused order and press of the kill switch is written down with the time and who did it. Entries are added and never changed.

When money is involved, "what happened?" needs an exact answer. The log is where it comes from.

## 8. A person approves every order

The workstation prepares, previews and checks. A person decides. All the controls above make that decision better informed. None of them replaces it.

## The checklist

- Simulator, paper and live behind one interface, with the mode always visible.
- Limits checked on the server before every order.
- A preview with fees and margin before approval.
- The broker's questions shown to the person, not suppressed.
- Your own ID on every order, and a status check before any retry.
- A kill switch that is simple, separate and tested.
- An audit log that is only ever added to.
- A person between the software and the market.

If your software can spend money, move stock or send things that can't be taken back, send me what it's allowed to do and I'll tell you which of these controls I'd add first.

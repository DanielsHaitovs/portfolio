---
title: "Adding payment methods to a gateway: crypto, QR codes, bank transfers, Apple Pay and Google Pay"
description: How to add crypto, QR code payments, bank transfers, Apple Pay, Google Pay and hosted payment pages to one payment gateway, so that the tenth provider is as easy to add as the second.
date: 2026-12-19
period: Late 2025
tags: NestJS, Payments, Crypto, QR code, Bank transfers, Apple Pay, Google Pay, Hosted payment page, Integrations
---

At the fintech payment gateway I work on, I added payment provider services for crypto, QR code payments, bank transfers, Apple Pay and Google Pay, and for hosted payment pages, both our own and the providers'.

Every provider has its own API, its own words for the same things and its own idea of when a payment is done. Add them one by one without a plan, and the gateway turns into a pile of special cases. This post is how to keep it one system. It describes the approach, not the gateway's internals.

## 1. One contract for every provider

The rest of the gateway should never know which provider it's talking to. Each provider gets its own service, and every service offers the same few operations:

- **Create a payment** and return what the customer needs next: a redirect, a QR code, bank details or a wallet sheet.
- **Get the status** of a payment.
- **Refund**, where the method allows it.
- **Read a callback** and turn it into the gateway's own event.

A new provider then means writing one new service behind the same contract. Nothing else in the gateway changes.

## 2. One set of statuses

Providers say "authorised", "captured", "settled", "completed", "confirmed" and "success", and don't mean the same thing by them. Inside the gateway there should be one short list, something like: created, pending, paid, failed, expired, refunded.

Each provider service translates its provider's statuses into that list, once, in one place. Merchants integrate against the gateway's list and never learn a provider's vocabulary.

## 3. Design for "not yet"

The biggest difference between methods is not the API. It's how long the answer takes:

- **Cards and wallets** answer in seconds.
- **QR codes** take as long as the customer needs to pick up a phone, and the code expires.
- **Bank transfers** can take hours or days.
- **Crypto** is seen quickly, but only counts after enough confirmations on the network.

A gateway that assumes "pay, then know" works for cards and breaks for everything else. So every payment can stay pending for a long time, has an expiry, and gets its final status from a callback or a scheduled status check, never from the customer's browser coming back.

## 4. What each method brings with it

**Hosted payment page, ours or the provider's.** On a provider's page, the customer leaves for the provider's site and the sensitive details never touch your systems. It's the fastest to add and the least to secure. Your own page gives full control of the design and the flow, and makes you responsible for everything on it, which for card data means a much larger PCI DSS scope. Offering both lets each merchant choose.

**Apple Pay.** Apple wants a merchant ID, certificates and every domain that shows the button registered and verified. The payment arrives as an encrypted token, which you decrypt yourself or pass on to the provider that processes it. It has to be tested on real devices.

**Google Pay.** The gateway gets an encrypted token as well. One detail matters in Europe: a card stored only as a number (`PAN_ONLY`) may still need a 3D Secure step, while a device token (`CRYPTOGRAM_3DS`) is already authenticated. The flow has to handle both.

**QR code payments.** The customer scans a code with a banking or wallet app and approves there. The page showing the code has to wait, show the time left, and react when the payment arrives or the code expires.

**Bank transfers.** The customer sends the money on their own, later, from their bank. Everything depends on matching incoming transfers to payments by reference, and on rules for the awkward cases: wrong reference, too little, too much, twice.

**Crypto.** The amount is fixed at an exchange rate that's only held for a short window. Decide in advance what happens when the customer pays late, pays a bit less because of network fees, or sends the wrong currency.

## 5. All results through one door

Each of these methods reports results by callback, and each provider does it differently. They should all enter the same way: verified, stored, and processed afterwards. I described that in [A callback inbox for payment providers](/blog/callback-inbox-for-payment-providers).

For slow methods, add a scheduled status check for payments that have been pending too long. Bank transfers and crypto are exactly where a missed callback goes unnoticed for days.

## 6. Switch methods on with configuration

Which methods a merchant can use, in which countries and currencies, and through which provider should be settings, not code. That makes it possible to:

- Turn a method on for one merchant without a release.
- Route a method through a second provider when the first has an outage.
- Take a misbehaving provider out for everyone in seconds.

## 7. Test each provider the same way

- **Contract tests** per provider service, with recorded real responses and callbacks, including the ugly ones: declined, expired, duplicate, out of order.
- **The provider's sandbox** for the full flow. Sandboxes are often kinder than production, so don't stop there.
- **A small real payment** in production for each new method, through a test merchant, including a refund.

## The checklist

- One service per provider, all behind the same contract.
- One internal list of statuses, translated per provider in one place.
- Every payment can be pending for long, and expires.
- Final status from callbacks and scheduled checks, not from the browser.
- Hosted pages, wallets, QR, bank transfers and crypto each with their own edge cases written down.
- Methods and routing as configuration.
- Contract tests, sandbox, then a real payment and refund.

If you need a payment method added, or your payment code has become a pile of special cases per provider, send me what you have and I'll tell you how I'd structure it.

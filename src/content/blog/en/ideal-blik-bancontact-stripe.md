---
title: Adding iDEAL, BLIK and Bancontact to a store with Stripe
description: What to check before you switch on local EU payment methods in Stripe: currencies, redirects, webhooks, refunds and the iDEAL to Wero change.
date: 2026-12-18
tags: Stripe, iDEAL, Wero, BLIK, Bancontact, Przelewy24, Checkout
---

If your store ships to the Netherlands, Belgium or Poland but only takes cards, many shoppers there reach the payment step and don't find the way they normally pay. In the Netherlands that's iDEAL, in Belgium Bancontact, in Poland BLIK and Przelewy24.

Stripe supports all four, and switching them on in the Dashboard takes a few minutes. Making them work reliably takes a bit more, because they don't behave like cards. This is the checklist I go through when I add them to a store.

## 1. Check the currency first

Each method only works in certain currencies. If your checkout charges in the wrong one, the method simply doesn't appear, and nothing tells you why.

| Method | Shoppers in | Currency | Minimum |
| --- | --- | --- | --- |
| iDEAL \| Wero | Netherlands | EUR | €0.01 |
| Bancontact | Belgium | EUR | €0.50 |
| BLIK | Poland | PLN only | 2.00 PLN |
| Przelewy24 | Poland | EUR or PLN | €0.50 |

BLIK is the one that catches people out. If your store charges Polish customers in euros, BLIK won't show up at all. You either need PLN prices for Poland, or you offer Przelewy24, which accepts EUR.

## 2. Check the website requirements

Stripe may review your account after you turn these methods on, and some of them have rules about what your website shows:

- **iDEAL | Wero** wants your company registration number on the site (the KvK number for Dutch companies, or your local equivalent), plus at least two ways to contact you, such as an email address and a phone number.
- **Przelewy24** wants your business address, tax ID, registration number, a return and refund policy, a privacy policy and terms of service.
- Some business categories can't use iDEAL or Przelewy24 at all. Stripe lists them on each method's page.

It's much easier to fix the footer before you switch these methods on than after Stripe restricts them.

## 3. Don't confirm the order on the return page

iDEAL, Bancontact and Przelewy24 send the shopper away to their bank and back. BLIK keeps them on your page while they approve the payment in their banking app.

In both cases the shopper might never come back to your "thank you" page. They close the tab, lose signal, or (with BLIK on a phone) stay in the banking app, because BLIK doesn't send them back to your page.

So the order should be marked as paid by the **webhook** (`payment_intent.succeeded`), not by the return URL. The return page can show the status, but your back end should never depend on the shopper landing there. Two things make the webhook dependable:

- **Handle each event once.** Stripe can send the same event more than once. Store the event ID and skip it if you've already processed it, so an order is never created or shipped twice.
- **Answer fast, do the work after.** Reply to Stripe with a 2xx right away and put the slow work (ERP sync, emails, invoices) on a queue. A webhook that times out gets retried, and that's how duplicate orders happen.

If you only fix one thing from this list, fix this one. Missing or slow webhooks are a common reason for "the payment went through but there's no order".

## 4. Know how refunds work

Refunds for these methods are not card reversals. They are a separate bank transfer back to the shopper, and they behave differently:

- **They're asynchronous.** A BLIK refund can take up to two hours, a Przelewy24 refund up to three business days, an iDEAL refund up to 7 days to be confirmed.
- **They can fail.** Stripe then sends `refund.failed` and returns the money to your balance, and you have to pay the shopper back another way. Something in your system should listen for that event.
- **They have deadlines.** You can refund iDEAL and Przelewy24 payments for 180 days, Bancontact and BLIK for two years.
- **Shoppers may not recognise them.** The refund shows up as an incoming transfer, not as "refund". Send the shopper an email when you refund, so they know what the money is.

## 5. Chargebacks are rare, but BLIK has disputes

Because the shopper approves the payment with their own bank, iDEAL, Bancontact and Przelewy24 don't have chargebacks. If a shopper complains to their bank, the bank sends them back to you.

BLIK is different: shoppers can open a dispute, Stripe holds the amount, and you have 12 days to send evidence such as tracking or proof of delivery. Keep that evidence for Polish orders.

## 6. Plan for iDEAL becoming Wero

iDEAL is being replaced by **Wero**, the payment method of EPI (European Payments Initiative), which bought iDEAL. According to Stripe:

- Since the first quarter of 2026, checkouts have to show the name **"iDEAL | Wero"**. With Stripe's own checkout or Payment Element this happened automatically. A custom checkout had to update the logo and text by 31 March 2026, or risk iDEAL being turned off on the account.
- From the fourth quarter of 2026, Dutch shoppers can pay with Wero itself, and stores can offer it next to iDEAL.
- iDEAL is expected to shut down between 2027 and 2028. Stripe recommends moving to Wero during 2027.

If your store has a custom-built checkout that still says "iDEAL", check it now.

## 7. Test the unhappy paths

Stripe's test mode lets you simulate a successful and a failed payment for each method. Before going live I test at least:

- A successful payment where the shopper never returns to the store. Does the order still appear?
- A failed or cancelled payment. Is the stock released and the cart still there?
- The same webhook arriving twice. Is there still only one order?
- A full and a partial refund, and what happens when the refund fails.
- A Polish shopper on a phone with BLIK. Is there a clear way back to the order status?

## The short version

Turning on local payment methods is a setting. Making them reliable is mostly about currencies, webhooks and refunds. Get those right and they work quietly in the background, which is all a shopper wants from a payment.

If your store already has these methods and something doesn't add up, like paid orders that never appear or refunds nobody notices failed, send me the problem and a link and I'll tell you what's wrong.

*Facts about each method come from Stripe's documentation for [iDEAL | Wero](https://docs.stripe.com/payments/ideal), [BLIK](https://docs.stripe.com/payments/blik), [Bancontact](https://docs.stripe.com/payments/bancontact) and [Przelewy24](https://docs.stripe.com/payments/p24), and the [iDEAL to Wero migration notes](https://support.stripe.com/questions/ideal-to-wero-migration), as of December 2026. Check them before you rely on a number here.*

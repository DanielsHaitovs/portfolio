---
title: "Automating production for B2B clients: setup, order parsing, invoices and accounting"
description: How B2B orders that arrive as email attachments, through client portals and APIs, and as files over FTP can become production orders and invoices without retyping, from my work for a manufacturer selling in 7 countries.
date: 2026-12-19
period: Mid 2023
tags: NestJS, Next.js, B2B, Automation, Integrations, Invoicing
---

Next to its web stores, the Dutch manufacturer I worked for also sells to business clients. In 2023 I was given the chance to maintain those B2B clients and to automate production around what they need: production setup, order parsing, invoices, accounting and more.

A web store sends every order in the same shape. Business clients don't.

## What it looked like

- **Orders came in three ways:** as email attachments in PDF and Excel, through the client's own portal or API, and as CSV or XML files over FTP.
- **Production setup** meant two things: preparing the products and templates for each client, and the settings for the machines.
- **Invoices** were generated automatically.

I built this as NestJS services, with screens in Next.js. Below is how I'd approach each part today. It's general advice, not a description of the manufacturer's system.

## 1. One order format inside

Whichever way an order arrives, turn it into the same internal order before anything else happens: who the client is, their order number, the lines with your own product codes, quantities, the delivery address and the date they want it.

Production and invoicing only ever see that format. A new client then means one new reader, and nothing behind it changes. I wrote about the same idea in [Amazon orders from seven channels](/blog/amazon-orders-from-7-channels).

## 2. A reader for every way in

- **Email attachments.** Give orders their own mailbox and let the service read it. Excel is the easy case: one column mapping per client. PDF is the hard one, because the text has to be pulled out with rules for each client's layout, and layouts change without warning. So check every parsed PDF against itself. If the lines don't add up to the total on the page, a person looks at it.
- **Portal or API.** Fetch new orders on a schedule, or accept the client's webhook if they offer one. Store the raw answer before parsing it, so you can read it again after fixing a bug.
- **Files over FTP.** Use SFTP. Don't read a file that is still being written: wait until its size stops changing, or agree that the client uploads under a temporary name and renames it. Move processed files to an archive folder and never delete them.

## 3. Check and match

- **Their codes to your codes.** Clients order by their own product numbers. Keep a mapping table per client. An unknown code stops the order. It is never guessed.
- **No duplicates.** A client and their order number together are unique. The same order arriving by email and over FTP must become one order.
- **A list of exceptions.** An order that fails a check goes onto a screen with the original file next to it. A person fixes it and releases it, and the fix becomes a rule for next time.

## 4. Production setup as data

Every B2B client has its own products, its own templates and its own machine settings. Keep them as data that someone can edit on a screen, not as code.

Then taking on a client is filling in a setup, and a parsed order finds the right setup by client and product. Run a sample order through a new setup before the first real one arrives. I wrote about the templates themselves in [another post](/blog/optimising-production-templates).

## 5. Invoices from the same order

- **One source.** Generate the invoice from the same internal order that went to production, so the invoice can't disagree with what was made.
- **Numbers in sequence.** In the EU an invoice number has to be sequential and unique. Take it from one place, at the moment the invoice is final and not before.
- **Their order number on your invoice.** The client's accounts department will ask for it.
- **VAT rules written down once.** Selling to businesses across borders has VAT rules of its own. Let an accountant define them, then put them in the code as rules per client and country.

## 6. Know when a client goes quiet

Automated order flows fail silently. A mailbox password expires or a file transfer stops, and nothing looks broken. For each client, record when the last order arrived, and raise an alert when a client who orders every day has been quiet for two.

## The checklist

- One internal order format, and one reader per way in.
- Parsed PDFs checked against their own totals.
- Raw files and answers kept.
- A mapping table per client, and no guessing.
- Client and order number unique together.
- A screen for the orders that fail.
- Production setup per client as data, tested with a sample order.
- Invoices from the same order, numbered in sequence.
- An alert when a client goes quiet.

If your team still types B2B orders over from emails and spreadsheets, send me two or three example orders and I'll tell you which of them a service can read on its own.

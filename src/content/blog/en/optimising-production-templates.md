---
title: "Optimising production templates for a manufacturer"
description: What a production template is on a store that sells personalised products, and the seven things I worked on to optimise them, from wrong output and print quality to speed, file size and order throughput.
date: 2026-12-19
period: Early 2023
tags: Magento 2, PHP, Personalised products, Print files, Performance, E-commerce
---

In the Netherlands I worked for a manufacturer that sells its products online in seven countries. Customers personalise the products on the website, and every order then has to be made exactly the way the customer set it up.

That's the job of the production template. It's the print file configuration that aligns the items a customer personalised on the website, and it works on two levels:

- **Inside one product,** it places what the customer chose: the text, the font, the colour and the icon.
- **On the print sheet,** it lays out the ordered products next to each other.

The code for this lived in the Magento store, in PHP. In early 2023 I was given the chance to optimise those templates.

## What there was to optimise

I worked on seven things:

- **Errors and wrong output:** files that fail, or that come out different from what was ordered.
- **Print quality:** how good the result looks once it's printed.
- **Generation speed:** how long it takes to make a file.
- **File size:** how heavy the files are.
- **Database queries:** the data every file needs.
- **Order throughput:** how many orders get through to production in an hour.
- **Front-end rendering:** what the customer sees on the website.

Below is what usually goes wrong in each of them, and what helps. It's general advice for any store that turns personalised orders into print files, not a description of the manufacturer's system.

## 1. Wrong output comes first

A slow file costs minutes. A wrong file costs material, a reprint and a late delivery, and often nobody notices until the product is in the customer's hands. So start here.

- **Collect the failures.** Every file that failed or was sent back, with the order it came from. Patterns show up quickly: one template, one product, one kind of input.
- **Look at the input.** Personalised orders contain whatever customers type: very long text, empty fields, accents, emoji, characters the font doesn't have.
- **Stop bad input on the website.** If a text can't fit or a character can't be printed, say so while the customer is still typing, not after they have paid.
- **Fail loudly.** A generator that can't place something should stop and report the order. A file that looks finished but is wrong is the worst outcome.
- **Keep test orders for every template.** After each change, generate them again and compare the result with a version that was approved. That catches the template that moved by two millimetres.

## 2. Print quality

What looks sharp on a screen can still print badly.

- **Text and shapes as vectors,** so they stay sharp at any size, with the fonts embedded in the file.
- **Images with enough pixels,** wherever a template uses them. A common rule for print is 300 pixels per inch at the printed size.
- **Colours agreed with production.** Screens show RGB and most printing works in CMYK, so decide together with production which colour profile the files use.
- **Sizes in real units.** Positions and margins in millimetres, checked against a printed sample.

## 3. Generation speed

Measure before changing anything: how long does each step of making one file take? The slow step is rarely the one you expect.

- **Load once, use many times.** Templates, fonts and shared images don't change between orders. Read them once and keep them in memory.
- **Generate in the background.** A file is made by a worker that takes jobs from a queue, never inside the customer's request.
- **Don't make the same file twice.** If nothing in the order changed, reuse the file that exists.

## 4. File size

A heavy file is slow at every step after it's made: saving it, sending it and opening it at the machine.

- **Embed once.** An icon or background that appears fifty times on a sheet should be stored in the file once and reused.
- **Images no bigger than print needs.** An image at ten times the needed resolution adds weight, not quality.
- **Only the characters you use.** A subset of a font is far smaller than the whole font.

## 5. Database queries

Making a file needs the order, its lines, what the customer chose on each line, and the template. The usual mistake is one query per line. That's fine for one order and painful for ten thousand.

- Load what a batch of orders needs in a few queries, not one per item.
- Index the columns the job filters on, such as status and date.
- Read only the columns the file needs.

I wrote about finding and fixing one slow query in [another post](/blog/slow-query-20-seconds-to-400-ms).

## 6. Order throughput

Throughput is how many orders go from paid to ready for production in an hour. In a busy season that number decides whether orders ship on time. The manufacturer's peak runs from the end of April to mid-September, with tens of thousands of orders a day, and I wrote about [getting the store through it](/blog/magento-peak-season-tens-of-thousands-of-orders).

- **Several workers on one queue,** so more orders are handled at once and adding a worker adds capacity.
- **One bad order must not block the rest.** Retry it a few times, then park it in a list for a person to look at, and carry on.
- **Watch two numbers:** how many orders are waiting, and how old the oldest one is.

## 7. Front-end rendering

On a store like this, the customer sees a preview while they personalise the product. Two things matter there.

- **The preview has to match the product.** The surest way is to draw it from the same template data that production uses, so there is only one definition of where things go.
- **It has to feel instant.** Draw the preview in the browser, wait for the fonts to load before drawing, and don't redraw on every keystroke when a short pause will do.

## The checklist

- Failures collected, with the order behind each one.
- Bad input stopped on the website.
- Test orders for every template, compared after each change.
- Vectors, embedded fonts, images checked for resolution, colours agreed with production.
- Timings per step, templates and fonts loaded once, files made in the background.
- Icons and images embedded once and at print resolution, fonts as subsets.
- A few queries per batch, not one per item.
- A queue with several workers, and a place for orders that fail.
- A preview drawn from the same template as the print file.

If your store sells personalised products and the files for production are slow, heavy or sometimes wrong, send me an example order and I'll tell you where I'd look first.

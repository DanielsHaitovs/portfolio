---
title: "A website for a water-well drilling company on Next.js"
description: Building a water-well drilling company's website on Next.js, with online appointment booking, automatic email confirmations, and Google Search Console and Google Analytics so it can be found and measured.
date: 2026-12-19
period: 2026
tags: Next.js, React, TypeScript, Google Search Console, Google Analytics, SEO
---

In 2026 I researched, designed and built the website of a water-well drilling company, end to end, on Next.js. Visitors can book an appointment online and get a confirmation by email on their own, and the site is tracked with Google Analytics and Google Search Console. At launch it scored 100 out of 100 for SEO.

A site like this has one job: turn someone who needs a well into a booked appointment. Nobody browses a drilling company's website for fun. This post is what that job takes on a small business site.

## 1. Start with what the customer wants to know

That's why the work started with research and not with code. Someone who lands on the site has a few practical questions, and the pages should answer them in the order they're asked:

- Do you do what I need, where I live?
- What does it involve, and how long does it take?
- What decides the price?
- How do I get you to come and look?

Each service gets its own page with a clear title, because that's what people type into Google. And the way to book is on every page, not hidden behind "Contact".

## 2. Booking without a phone call

Many customers of a local business would sooner fill in a form in the evening than call during working hours. The site has a booking form backed by a small REST API:

- **The form** asks only for what's needed to plan a visit.
- **The API** checks the input on the server, stores the request and answers clearly, whether it worked or not.
- **Two emails go out by themselves:** a confirmation to the customer, so they know it arrived, and a notification to the company, so nobody has to watch an inbox.

Two details matter more than they look. Spam protection, because a public form attracts bots within days. And a booking must never be lost: if sending the email fails, the request is still stored, and the email is tried again.

## 3. A perfect SEO score is the baseline

A 100 out of 100 SEO score doesn't put a site at the top of Google. It means nothing technical is in the way:

- **Every page has its own title and description**, written for the person searching.
- **One clear main heading per page**, and headings in order below it.
- **Pages are rendered on the server**, so the text is in the HTML when Google reads it.
- **Images have descriptions** and the right size for the screen.
- **It works well on a phone.** Most local searches happen on one.
- **A sitemap and a robots file** tell Google what to index.
- **Structured data** tells Google this is a local business, with its services, area and contact details.

Next.js makes the technical side straightforward: metadata per page, server rendering, image handling and a generated sitemap are built in. The content still has to be written for people.

## 4. Search Console and Analytics from the first day

Launching without measuring is guessing:

- **Google Search Console** shows whether Google has indexed the pages, which searches show the site and where it ranks for them. The sitemap goes in on launch day.
- **Google Analytics** shows where visitors come from and what they do. The one number that matters is a booking sent, so that's set up as the main event. A page with many visits and no bookings is the next page to improve.

After a few weeks, Search Console shows which searches the site appears for but doesn't get clicks on. Those are the titles and pages to work on next.

## 5. Fast, because customers are on their phones

Someone searching for a driller may be standing in a garden with a weak signal. Pages are pre-built where they can be, images are small, and almost no JavaScript is needed to read a page or send the form.

## The checklist

- Pages that answer the customer's questions, one per service.
- A booking form on every page, with server-side checks.
- Automatic emails to the customer and the company, and no lost requests.
- Titles, descriptions, headings, image descriptions, sitemap and structured data.
- Search Console and Analytics live at launch, with a booking as the main event.
- Fast on a phone with a weak signal.

If your business site gets visitors but no enquiries, send me the link and I'll tell you what I'd change first.

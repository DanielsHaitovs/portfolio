---
title: "Importing bank statements from PDF, XLSX and DOCX"
description: Parsing bank statements in different file formats into one clean list of transactions for my AI accounting assistant, and the checks that catch a wrong import before it reaches the books.
date: 2026-12-19
period: December 2026
tags: Own product, Parsing, PDF, Accounting, NestJS, TypeScript
---

My [AI accounting assistant](/blog/an-ai-accountant-for-latvian-rules) is only as good as the transactions it can see. Those arrive as bank statements, and banks don't agree on a format. The assistant imports statements from PDF, Excel (XLSX) and Word (DOCX) files and turns them into one clean list of transactions.

This is how I'd approach that import, whatever it's built with.

## 1. One transaction, one shape

Before any parser, decide what a transaction looks like inside the system:

- the booking date,
- the amount, with a sign: money in is positive, money out is negative,
- the currency,
- the other party,
- the description or payment reference,
- the bank's own transaction ID, if the statement has one,
- the file it came from, and where in the file.

Every reader produces exactly this and nothing else. Whatever comes after the import, categories, reports or AI, never needs to know what the file looked like.

## 2. A reader for each format

- **Excel.** The friendliest format, because the columns already exist. The work is in the details: find the header row, which is rarely the first one, map the columns by their names and skip the summary rows at the bottom.
- **Word.** A statement in a DOCX file is usually a table inside a document. Read the table's rows and cells from the document structure, not from the visible text, or the columns run together.
- **PDF.** The hard one. A PDF doesn't contain a table. It contains pieces of text at positions on a page. Rows have to be rebuilt from those positions, and three things break simple approaches: a description that wraps onto a second line, a header and footer repeated on every page, and a row that is split across two pages.

Write one reader per bank layout and let the file choose its reader: by its type first, then by something only that bank prints. A statement no reader recognises should be refused with a clear message. A reader that half understands a file is worse than no reader.

## 3. Numbers and dates are traps

- **Decimal commas.** `1.234,56` and `1,234.56` are the same amount in two countries. Decide per reader which one applies. Never guess per value.
- **Money as whole cents.** Parse amounts into integers. Floating point numbers and money don't mix.
- **Sign conventions.** Some statements have one signed column. Others have separate debit and credit columns, or a letter after the amount.
- **Dates.** `03/04/2026` is the third of April or the fourth of March. Each reader states its format.
- **Excel's own ideas.** Excel can store a date as a number and show an account number in scientific notation. Read the cell's raw value and convert it yourself.

## 4. Validate every row

Each parsed row goes through a schema before it's accepted. In TypeScript, Zod is a good fit: the schema describes what a valid transaction is, and a row that doesn't match is rejected with the reason and the row it came from.

A row that fails stops the import. A statement with one missing transaction is not a slightly worse statement. It's a wrong one.

## 5. Let the balance be the judge

A bank statement brings its own test. It states an opening balance and a closing balance, and the sum of the transactions has to explain the difference exactly.

If opening balance plus all transactions equals the closing balance, the import is almost certainly complete and the signs are right. If it's off by even one cent, something was skipped, doubled or read with the wrong sign, and the import should not go through.

This one check catches most parser bugs.

## 6. The same transaction twice

Statements overlap. Someone exports January, then January to March, and now January exists twice.

- **Use the bank's transaction ID** when the statement has one.
- **Otherwise build a fingerprint** from account, date, amount, other party and reference, and skip rows whose fingerprint already exists.
- **Be careful with honest twins.** Two card payments of the same amount in the same shop on the same day are real. A running balance or the position within the day tells them apart.

## 7. Show before saving

Before anything is written, show a preview: how many transactions, the period, the opening and closing balance, how many are new and how many are already known. One click confirms it. And keep the original file. When a number is questioned a year later, the source is one click away.

## The checklist

- One internal transaction format, with the source file and position.
- One reader per format and bank layout, and a refusal for unknown files.
- Decimal style, date format and sign convention fixed per reader.
- Amounts as whole cents.
- Every row validated against a schema.
- Opening balance plus transactions equals closing balance, to the cent.
- Duplicates caught by ID or fingerprint.
- A preview to confirm, and the original file kept.

If your team still copies numbers out of PDFs into a spreadsheet or a system, send me one example file and I'll tell you how reliably it can be read.

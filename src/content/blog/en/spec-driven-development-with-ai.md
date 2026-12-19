---
title: "Spec-driven development with AI on my commerce and ERP platform"
description: How I build my own commerce and ERP platform with AI. Specs first, custom skills for epics, tickets, coding standards, design review, testing and UI design, and my own review before anything ships.
date: 2026-12-19
period: Early 2026
tags: Own product, AI, Spec-driven development, Claude Code, Nx, Agent skills
---

I build [my own commerce and ERP platform](/blog/building-a-commerce-and-erp-platform) alone, and I build it with AI coding agents. That doesn't mean typing "build the feature" and hoping. It means writing down what the feature is before any code exists.

This is how the work is set up, and why.

## Why the spec comes first

An agent writes code fast. It also guesses fast. Every gap in the request gets filled with something that sounds reasonable, and you find out in review, or in production.

A spec closes the gaps before the code starts: what the feature does, why it exists, what is out of scope and how to tell that it's done. Writing it takes time. Skipping it takes more, because that time goes into reading a large change that solved a slightly different problem.

## From idea to code in steps

I use Spec Kit, GitHub's open-source toolkit for spec-driven development. Its flow is simple: the project's principles are written down once, and after that every feature goes through the same steps. A specification, then a plan, then a list of tasks, then the implementation, each one reviewed before the next begins.

On top of that I have my own skills for two of those steps:

- **Epics.** Turning an idea into a described piece of work with a clear edge.
- **Tickets.** Cutting an epic into pieces small enough to build and review one at a time.

A small ticket is the unit that makes AI work reviewable. I can read a change of two hundred lines properly. I can't do that with five thousand.

## Skills: my standards, written once

A skill is a set of written instructions for one kind of work. The agent reads it when it does that work. Besides epics and tickets, mine cover:

- **Coding standards:** how code in this project is structured and named.
- **Design review:** what a change is checked against before it's accepted.
- **Testing:** what has to be tested, and how.
- **UI design:** how screens in the product look and behave.

Without them, every session starts from zero and the agent writes average code from the internet. With them, it writes to this project's rules, and I don't have to repeat those rules in every request.

## Context the agent can't guess

Two more things give the agent knowledge about the project:

- **AGENTS.md.** A plain file in the repository that tells a coding agent how the project works: the commands, the structure and the rules.
- **The Nx MCP server.** The platform is an Nx monorepo with many services. The server connects the agent to Nx itself: its documentation, the tasks that are running and the structure of the workspace. The agent can then ask which project depends on which, and doesn't have to guess.

I didn't build the MCP server. I use it, the same way I use a compiler.

## More than one agent

I work with Claude Code, Codex and OpenCode. That only works because nothing important lives inside one tool. The specs, the skills and AGENTS.md are files in the repository. Whichever agent picks up a ticket reads the same rules.

## Review is still my job

Nothing ships before I've reviewed it. The agent proposes and I decide.

- **I read the change,** against the ticket it was meant to solve.
- **The tests have to pass:** unit tests and end-to-end tests in a real browser.
- **Some code deserves a slower read:** sign-in, permissions, the border between two tenants, anything that moves money or migrates data. There are no shortcuts there, with or without AI.

## What it changes

The speed comes from the agent. The judgment sits in the spec, the standards and the review, and those are mine. That's what I mean when I say I ship at AI speed with senior judgment.

It's not vibe coding, where nobody reads the result. And it's not refusing a tool that removes the typing from a job that was never about typing.

## The checklist

- A spec before code: what, why, what's out of scope, how to tell it's done.
- Small tickets, so every change can be read properly.
- Standards written down as skills, not repeated in every request.
- Project rules in the repository, where any agent finds them.
- Tests that must pass, and a person who reads every change.
- A slower read for sign-in, permissions, money and data migrations.

If your team uses AI coding tools and the results are uneven, send me how you work today and I'll tell you what I'd write down first.

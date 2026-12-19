---
title: "Building my own commerce and ERP platform"
description: Why I started my own platform for B2B and B2C stores with ERP, sales and accounting built in, and how it's put together, from NestJS services behind a gateway to multi-tenancy, MFA, durable messaging and monitoring.
date: 2026-12-19
period: Mid 2023
tags: Own product, NestJS, Next.js, PostgreSQL, Nx, Microservices, ERP, B2B
---

In 2023 I started my own product: a platform where a business can set up a B2B and B2C store in a few clicks, with the ERP, warehouse, sales and accounting built in. I designed and built all of it myself, from the architecture to the monitoring.

Most shops end up with one system for the store, another for stock, another for invoices, and integrations between them that somebody has to keep alive. I've built many of those integrations for clients. This platform starts from the other end: one system where those parts already know each other.

This post is a tour of how it's put together, and why each part is there.

## One repository, many services

All the code lives in one Nx monorepo with pnpm: every back-end service, the UI and the code they share. Shared code is written once and used by every service, and one command builds and tests only what a change touches.

The back end is a set of NestJS services running on Fastify, each with one job:

- **A gateway.** The single entry point. Everything from outside goes through it.
- **Users, roles and sign-in.** Who you are and what you're allowed to do.
- **Audit.** A record of who changed what, and when.
- **Product catalogue.** The products a business sells.

The business works in a Next.js workspace, and the API is documented with Swagger. The code follows domain-driven design, which keeps the business rules of each area inside that area.

## Every business in its own space

The platform is multi-tenant. Many businesses use the same system, and each one sees only its own data. That rule can't live in the UI. It has to hold on every request and every query, so it's part of the foundation and not a feature added later.

Around it sits what a business expects before it trusts a system with its orders and its books:

- **MFA.** Sign-in with a code from an authenticator app (TOTP) on top of the password.
- **Invitations.** A business invites its own team, and each person gets a role.
- **An audit trail.** When something changes, there's a record of who did it.

## Services that don't lose work

Splitting a system into services creates a new problem: what happens when one of them is down, slow or restarted in the middle of something? Three choices deal with that:

- **Durable messaging over RabbitMQ.** Services pass work to each other as messages. The broker keeps a message until the receiving service confirms it's done, so a restart doesn't lose it.
- **Idempotent requests.** Networks retry, and users double-click. A request that arrives twice must only be carried out once. Redis holds a short lease per request, so the second copy is recognised and not processed again.
- **Background jobs on BullMQ.** Slow work runs in the background, with retries, and not inside the request a user is waiting for.

PostgreSQL holds the relational data, through TypeORM. MongoDB and Redis sit next to it for the data that fits them better.

## Services that trust nobody by default

Inside the platform, services talk to each other over mTLS. With ordinary TLS, only the server proves who it is. With mutual TLS, both sides do. A service accepts a call only from another service that can prove its identity, so getting into the network is not enough to talk to the services in it.

## Running it and watching it

The platform runs in Docker containers on Kubernetes, with Traefik and Nginx in front. A system made of services is only manageable if you can see inside it, so monitoring is part of the platform:

- **Metrics** in Prometheus, on Grafana dashboards.
- **Logs** collected by Promtail into Loki.
- **Traces** with OpenTelemetry and Tempo, which follow one request through every service it touches.

For tests there's Jest for units, Playwright for end-to-end flows in a real browser, and Mailpit to catch the emails the system sends, so flows that depend on email, such as invitations, can be tested from start to finish.

## Why it matters for client work

Every layer here is mine: architecture, back end, UI, infrastructure and monitoring. That's the same list a client's project has, whether it's a store, a payment service or a back office. Building all of it on my own product is how I know each layer from the inside, not only the one I was hired for.

If you're planning a platform, or need one of these parts added to the system you already have, send me what you have in mind and I'll tell you how I'd approach it.

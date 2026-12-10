# Customer Comment Overview — Independent Concept

An independent, unofficial concept demo by **Danish Munawar**. It is **not affiliated with,
endorsed by, or built for Brink Commerce**, and it uses no Brink Commerce logos, assets, or
private data. All customers, orders, and comments are fictional mock data.

## The problem

A public feature request, ["Improved order comment overview"](https://brinkcommerce.featurebase.app/p/improved-order-comment-overview),
describes the gap: internal order comments are only viewable on the specific order they were
written on. To see earlier notes about a customer — for example a suspected-fraud warning —
an agent has to open and check every one of that customer's orders. The request asks for all
manual order comments per customer in one overview.

## The feature

This demo builds that overview as a merchant-portal concept:

- **Search / select a customer** (by name, city, email, or order ID) from six mock customers,
  each with multiple orders and internal comments.
- **Aggregated timeline**: every comment across all of the customer's orders in one list,
  pinned notes first, then newest first. Comments carry tags (fraud watch, delivery issue,
  VIP, address check, general), dates, and authors.
- **Summary header**: total comments, pinned count, a fraud-watch flag when present, orders
  covered, and the last comment date.
- **Filter by tag**, **pin / unpin** critical notes, and **click a comment** to expand its
  order summary (placed date, status, total, channel, items).
- **Add a new comment** to any of the customer's orders — local state only, nothing is sent
  or stored anywhere.
- **Accessible**: semantic landmarks and headings, labelled controls, `aria-pressed` /
  `aria-expanded` states, visible focus outlines, skip link, live-region announcements,
  sufficient colour contrast, responsive layout, and `prefers-reduced-motion` support.
  No external images or fonts.

## Run, test, build

Requires Node.js (developed with Node 24) and npm.

```bash
npm install
npm run dev     # local dev server
npm test        # Vitest unit tests (aggregation, filtering, pinning, summary, search, add)
npm run build   # type-check + production build into dist/
```

## Tech

Vite + React + TypeScript + Vitest. Domain logic lives in `src/domain.ts` as pure functions
(`aggregateComments`, `filterByTag`, `togglePin`, `summarize`, `searchCustomers`,
`addComment`) with unit tests in `src/domain.test.ts`; mock data is in `src/data.ts`.

## Source

Public feature request that motivated the concept:
https://brinkcommerce.featurebase.app/p/improved-order-comment-overview

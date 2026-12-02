# BrewBox Shop

A small storefront for BrewBox Coffee, built with React 18 and Vite. Form validation is powered by Zod 3.

> This repository is the demo target for [RepoMedic](https://github.com/anshuraj669/repomedic). It contains
> intentionally planted maintenance problems (an outdated major dependency, accessibility
> violations and stale documentation) so the agents have real work to do.

## Getting started

```bash
npm install
npm run dev
```

Seed the sample catalogue with `npm run seed`, then open http://localhost:5173.

## Configuration

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Base URL of the orders API (defaults to `/api`) |

## Project layout

- `src/lib/products.ts` – the product catalogue
- `src/utils/format.ts` – money formatting helpers
- `src/lib/checkout.ts` – checkout validation

## Formatting prices

Use `formatPrice(cents)` to render a price:

```ts
formatPrice(1850); // "$18.50"
```

## Testing

```bash
npm test
```

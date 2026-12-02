# BrewBox Shop

A small storefront for BrewBox Coffee, built with React 19 and Vite. Form validation is powered by Zod 3.

> This repository is the demo target for [RepoMedic](https://github.com/anshuraj669/repomedic). It contains
> intentionally planted maintenance problems (an outdated major dependency, accessibility
> violations and stale documentation) so the agents have real work to do.

## Getting started

```bash
npm install
npm run dev
```

The sample catalogue is a static list in `src/lib/products.ts`, so there is nothing to seed. Open http://localhost:5173.

## Configuration

| Variable | Purpose |
|---|---|
| `VITE_API_BASE` | Base URL of the orders API (defaults to `/api`) |

## Project layout

- `src/lib/products.ts` – the product catalogue
- `src/lib/format.ts` – money formatting helpers
- `src/lib/checkout.ts` – checkout validation

## Formatting prices

Use `formatCurrency(cents)` to render a price:

```ts
formatCurrency(1850); // "$18.50"
```

## Testing

```bash
npm test
```

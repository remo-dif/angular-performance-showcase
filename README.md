# Angular Performance Showcase

An Angular e-commerce demo for reproducible browser performance experiments.
The `baseline` branch is the deliberately unoptimized reference implementation.

## Run locally

Use Node.js 24 LTS (at least 24.15) and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm start
```

Open [localhost:4200](http://localhost:4200). The development command starts
an Angular dev server and a local Node.js REST API backed by an in-memory
SQLite database seeded with deterministic synthetic products and orders.
The Angular dev server proxies API requests to the backend. Use the
production preview for performance measurements.

For a production performance audit, build and serve the optimized output instead:

```sh
pnpm build:prod
pnpm preview
```

Open [localhost:4300/dashboard](http://localhost:4300/dashboard) for the audit.
The preview serves both the built app and the API on the same origin.
The database resets from the canonical data on server start.

For a controlled static-fixture versus live API comparison:

```sh
pnpm measure --label fixture-reference --cache --compression br --brotli-quality 6 --data-source fixtures
pnpm measure --label sqlite-api --cache --compression br --brotli-quality 6 --data-source api
```

Both modes use identical API URLs, data, browser throttling and readiness
checks. The fixture mode serves precomputed JSON. The API executes SQL and
serializes and compresses its responses on request.

Products defaults to server-side pagination (50 records per page), virtual
scrolling, a 150 ms text debounce and immediate category filtering.
Open the [full-result comparison](http://localhost:4200/products?catalog-mode=full)
to use the previous unpaged behavior. Run
`pnpm measure --label product-pagination --pagination --compression br`
for the paired throttled pagination benchmark.
`ProductsFacade` coordinates query state, caching and the catalog services.
Open [client-side search](http://localhost:4200/products?search-mode=client)
to compare the original in-memory behavior. Run
`pnpm measure --label product-search --search --compression br`
for the paired throttled benchmark. To compare immediate and debounced
server search, run `pnpm measure --label search-debounce --search --search-debounce --compression br`.

Orders defaults to the [responsive cached table](http://localhost:4200/orders),
requesting 50 records per page and retaining three recently visited pages in
its scoped `OrdersFacade`. The [CDK virtual table](http://localhost:4200/orders/virtual)
and [AG Grid Community](http://localhost:4200/orders/grid) are optional lazy-loaded
comparison views. Navigate between all three from the Orders view links.
Measure all three with `pnpm measure --label orders-views --orders-grid --compression br`.

## Verify and measure

```sh
pnpm exec playwright install chromium
pnpm test --watch=false
pnpm e2e
pnpm measure --label current
```

See the [measurement protocol](docs/measurement-protocol.md) for settings, browser
requirements, and commit comparisons. Results describe local lab runs and vary
with the machine and browser. See the [performance report](docs/PERFORMANCE_REPORT.md)
for the scope of the comparison.

TODO: Choose a license.

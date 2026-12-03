# Angular Performance Showcase

An Angular e-commerce demo for reproducible browser performance experiments.
The `baseline` branch is the deliberately unoptimized reference implementation.

## Run locally

Use Node.js 24 LTS (at least 24.15) and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm start
```

Open [localhost:4200](http://localhost:4200). The demo uses synthetic data.

## Verify and measure

```sh
pnpm exec playwright install chromium
pnpm test --watch=false
pnpm e2e
pnpm measure --label baseline
```

See the [measurement protocol](docs/measurement-protocol.md) for settings, browser
requirements, and commit comparisons. Results describe local lab runs and vary
with the machine and browser. See the [performance report](docs/PERFORMANCE_REPORT.md)
for the scope of the comparison.

TODO: Choose a license.

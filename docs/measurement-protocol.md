# Measurement protocol

Use the pinned pnpm version and Node.js 24 LTS (at least 24.15). Start from a
clean checkout of the exact source commit. Install dependencies and Chromium.
Run each revision on the same machine and browser, with comparable load and
power settings. The app uses locally generated fixtures and assets.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm test --watch=false
pnpm e2e
pnpm analyze
pnpm measure
pnpm summary results/<git-sha>
```

Karma uses installed Chrome by default. Set `CHROME_BIN` to a Chromium
executable if needed. The measurement runner uses Playwright Chromium and
accepts a full Chrome executable via `CHROME_PATH`.

The runner builds with Angular's production configuration and serves the
browser output on an ephemeral loopback port. Each Lighthouse scenario
(`/dashboard`, `/products`, and `/analytics`) gets seven sequential runs.
Each run launches a fresh Chrome profile and enables Lighthouse storage reset.
The pinned Lighthouse package uses its default 412 × 823 mobile viewport
at device scale 1.75, with simulated 150 ms RTT, 1638.4 Kbps throughput, and
4× CPU slowdown. Each raw report records the resolved configuration.

Playwright uses its Desktop Chrome viewport preset with a fresh browser
context on each repetition. It starts from the full catalog, waits for the
local image URLs to load, then sends one search keystroke, selects Books, or navigates from
Products to Analytics. Each scenario repeats seven times. User Timing marks
measure from the input, change, or click event until the expected DOM state
and the following animation frame. Event Timing entries, when available, are
retained with each sample. Navigation measures heading readiness.

`bundle.json` includes the raw and gzip level-9 sizes of initial JS and CSS
linked from the generated index. All raw samples record the environment and
measured Git SHA. The generated summary reports the median and range.

Compare matching rows in two summaries from the same machine and browser
settings. Check sample counts and min/max before interpreting median changes.
Keep the raw reports with the measured commit SHA so others can audit them.
Running the benchmark again replaces sample files for that SHA.

These are lab measurements. Lighthouse uses simulated mobile throttling and the
interaction benchmark uses desktop conditions. Frame timing is a readiness
proxy. Field INP needs real user data. In development, add `?vitals=1` to log
attributed Web Vitals to the browser console.

The manual GitHub workflow uploads results as a workflow artifact.
The separate Lighthouse CI collection command is `pnpm build:prod` followed
by `pnpm lighthouse` and stores reports locally in `.lighthouseci/`.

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
pnpm measure --label baseline
pnpm summary results/<index>-<label>-<short-sha>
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
4× CPU slowdown. Each Lighthouse result records the resolved settings,
Lighthouse version, LCP element selector when available, and the navigation audits.
Simulated throttling is near-deterministic under comparable conditions.

Playwright uses its Desktop Chrome viewport preset, a fresh context and page,
and 4× CPU throttling via CDP in each of 15 repetitions per scenario. Every
repetition expands the catalog preview before timing starts, then waits for
the local images. Lighthouse still loads the catalog from a fresh page. The
six actions are typing `1`, typing `cat` as three key presses spaced
by at least 50 ms, selecting Books by keyboard, navigating to the Analytics
heading, navigating until the Analytics chart has nonempty SVG coordinates,
and navigating until the first Orders page renders. Search counts
and the first-page row count are asserted against the generated fixtures.
Starting with the debounce baseline, search readiness also checks the applied
query via `data-applied-query` on the count element. The input value can update
before the filter runs, and the expected count can match the pre-search count.
Use runs with the same readiness rule to compare search ready-frame timing.
The `orders-first-page` scenario has a different endpoint from the historical
`orders` scenario, which waited for the full table. Treat them as separate metrics.

The `analytics-chart` scenario applies CDP network throttling after setup:
150 ms latency, 204,800 bytes/s download and 84,375 bytes/s upload, with cache
disabled. CPU throttling remains 4×. Its readiness frame follows the first
nonempty polyline; the test subsequently asserts all 10,000 coordinates against
the original order fixture. Each repetition records the actual data resource's
timing and encoded, decoded, and transferred sizes. Response-end-to-ready-frame
includes parsing, Angular updates and frame scheduling, so it is not isolated
JSON parsing time. The `navigation` scenario continues to measure the heading
with the original loopback profile. To add or rerun only a specific interaction
without repeating Lighthouse, use `pnpm measure --label <label> --interaction <scenario>`.
The partial run's environment identifies its single scenario.

For HTTP cache experiments, measure paired cold and warm visits to the
production preview server:

```sh
pnpm measure --label http-cache --cache
pnpm compare results/<baseline-directory> results/<candidate-directory>
pnpm build:prod
node --test scripts/serve-cache.test.mjs
```

The cache mode records seven pairs for Dashboard, Products, Analytics and
Orders. Each pair uses a distinct Chromium context and two fresh documents in
the same context, with browser cache enabled and service workers blocked. It
does not use reload, history navigation or application state from the first
document. Network throttling applies from navigation start (150 ms latency,
204,800 bytes/s download, 84,375 bytes/s upload); CPU slowdown remains 4×.
The routes wait for fixture-derived Dashboard metrics, rendered catalog preview
and visible images, exact Analytics coordinates, or the first 50 Order rows.
Products additionally measures the load-more action after the preview, in both
documents. Each reported initial timing is from navigation start to the
animation-frame readiness marker; catalog expansion starts at pointerdown.
Resource Timing transfer bytes include resources completed in the interval.
A zero-transfer entry with nonzero decoded body is a cache hit; actual 304
responses are classified independently using CDP wire status. These are lab
navigation timings, with no Lighthouse or interaction scenarios executed in
cache mode.

The preview server's policy caches Angular hashed JS/CSS for one year as
immutable, revalidates unversioned fixtures on reuse with a content-derived
ETag, and serves the HTML shell with no-store. Rebuilding a fixture changes
its validator when its file metadata and contents change. Hosting outside the
local preview server requires an equivalent cache policy on that host.
The server regression test exercises 200, 304, same-size fixture replacement,
HEAD and missing resources.

To compare HTTP content encodings under the cache benchmark:

```sh
pnpm measure --label http-compression-identity --cache --compression identity
pnpm measure --label http-compression-gzip --cache --compression gzip
pnpm measure --label http-compression-br --cache --compression br
```

All three modes use the same production app and HTTP cache policy.
The option restricts the server's available text encodings; the browser
still advertises its real Accept-Encoding values. Each visit asserts the
selected response encoding for eligible text resources, and records
encoded, decoded and transferred byte sizes. The default server mode
negotiates Brotli or Gzip according to client preferences, with Brotli
preferred at equal quality. The production build generates Brotli quality 11 sidecars in the sibling
`dist/angular-performance-showcase/brotli/` directory. The preview loads
verified sidecars and prepares Gzip level 6 before listening, retaining only
compression that saves bytes on text files of at least 1,024 bytes.
Images and small files retain their original bytes. Changed text files
invalidate cached representations. Vary and representation-specific
fixture ETags preserve correct HTTP revalidation. Byte ranges use the
identity representation. HTML remains no-store and hashed bundle cache
directives remain unchanged.

For a same-code comparison of the two build-time Brotli qualities:

```sh
pnpm measure --label brotli-6 --cache --compression br --brotli-quality 6
pnpm measure --label brotli-11 --cache --compression br --brotli-quality 11
```

The build defaults to quality 11; set the environment variable
`BROTLI_QUALITY=6` for a quality-6 production build. The build manifest
records the original and compressed content hashes, sizes and preparation
time. The preview checks the original and sidecar hashes before reuse;
missing, corrupt or changed assets use the quality-6 runtime fallback.
The benchmark verifies every eligible artifact was consumed at startup
and saves the manifest as `brotli.json`. Both variants use the same
Angular configuration, Gzip fallback and cache benchmark.

Total build duration, Brotli preparation duration and server preparation
duration are recorded separately from browser timings. For deployment elsewhere, configure
equivalent compression and caching on the actual production host.

For a fixture-versus-API comparison, run:

```sh
pnpm measure --label fixture-reference --cache --compression br --brotli-quality 6 --data-source fixtures
pnpm measure --label sqlite-api --cache --compression br --brotli-quality 6 --data-source api
```

Both modes serve the same Angular build and API URLs. The default `api`
mode seeds an in-memory SQLite database from canonical products and orders
at startup and executes SQL per request. Fixture mode maps the same API
URLs to precomputed static JSON. The browser receives byte-equivalent
decoded responses. Both use the same HTTP validation policy and Brotli
quality 6 for this comparison. The production static assets still default
to build-time Brotli 11, while dynamic API compression uses quality 6.

The benchmark checks the `X-Data-Source` response header and records the
primary data request's TTFB, response duration, server processing time
(from the wire `Server-Timing` header), and API transfer bytes before
the ready frame. The raw headers also include SQL and encode timing for
live responses. The primary endpoint is the route's actual data dependency,
including the full catalog endpoint for the load-more action. Fixture
transfer bytes now count static fixture assets such as images. API
transfer bytes count the JSON endpoints. Historical fixture transfer rows
before the API migration cover both JSON and images.

For a client-versus-server product search comparison, run:

```sh
pnpm measure --label product-search --search --compression br
```

The same production build serves both `/products?search-mode=client`
and `/products?search-mode=server`. The latter is the normal default.
The client loads the complete catalog at its first filter and searches
the loaded data locally. The server requests only matching products
using `GET /api/v1/products?q=<query>&category=<category>`.
Both use literal case-insensitive substring matching, intersect category
selection, maintain fixture order, and update immediately on input.
The server resource cancels obsolete requests. Clearing server filters
returns to the preview unless the full catalog was explicitly loaded.
The complete set of matching rows is available to virtual scrolling.

The four scenarios are a narrow query, broad query, category selection
and three-key typing. Fifteen pairs per scenario alternate client/server
order. A fresh throttled browser context starts with the preview for each
mode. Cold search is its first filter and warm search repeats that filter
after clearing it in the same document. The evaluator derives expected
counts and first result from canonical products, then checks the applied
query/category, count, first row and list size before recording the next
frame callback. The browser applies CPU 4× and 150 ms latency,
204,800 bytes/s download and 84,375 bytes/s upload throughout.
It reports completed Resource Timing API bytes, CDP received body bytes,
requests including canceled requests, 304s and action-window long tasks.
Static assets use the default build-time Brotli 11, while the live
API uses Brotli 6 in both modes. The previous interaction benchmark
explicitly uses the client mode and retains its full-catalog setup.

For a server-search debounce experiment:

```sh
pnpm measure --label search-debounce --search --search-debounce --compression br
```

This uses the same paired search harness, with immediate server search
(`/products?search-mode=server&search-debounce=0&catalog-mode=full`) versus
150 ms text debounce in the same full-result mode. The previous client/server comparison explicitly
disables debounce in both modes. Category changes and clearing text
apply immediately, and the active HTTP resource is canceled when new
text is pending. Four scenarios cover one pasted query, category selection,
three keys matching all products and three keys matching a selective
subset. The timing window includes typing and any debounce delay.
The benchmark also reports last-input-to-ready duration. Tagged API
requests record completed SQL searches and summed preparation durations
in `api-observations.json`, including work for canceled browser requests
that finished on the backend. The header labels the action and has no
effect on payload, caching or query logic. Summed preparation duration
is elapsed processing time across requests, not CPU utilization.

For a server pagination comparison:

```sh
pnpm measure --label product-pagination --pagination --compression br
```

The previous full-result mode is available at `/products?catalog-mode=full`.
Both variants use the live SQLite API, the same 50-product initial preview,
150 ms text debounce, viewport geometry, CPU and network throttling. In paged
mode the full logical viewport length is known from the count. The CDK
rendered range requests 50-record SQL pages with a five-row lookahead.
Already retrieved pages stay in memory for the active filter. Changing
filters or jumping away from pending viewport pages cancels obsolete
requests, with keyboard focus requests pinned until their data arrives.
Placeholder rows are hidden from assistive technology and loaded rows
carry the full list size and global positions.

Two scenarios compare an unfiltered deep jump and a broad filtered
catalog search followed by a deep jump. The old preview's first scroll
is continued to the same target when the full data becomes available.
The target-ready frame requires the expected visible product and global
position. Revisit the target in the same document for warm scrolling.
Fifteen pairs per scenario alternate the full/paged order. The results
include first-filter and repeated-filter readiness, API transferred and
decoded bytes, requests, 304s and actual loaded record counts. API bytes
include prefetches completed during the phase even after target readiness.
The historical cache/search benchmarks explicitly use full mode to preserve
their original acquisition model.

For the three Orders comparison views:

```sh
pnpm measure --label orders-views --orders-grid --compression br
```

The same production build serves the default responsive table at `/orders`,
the CDK virtual table at `/orders/virtual`, and the AG Grid route at
`/orders/grid`. All three use the 50-order API and Previous/Next navigation.
The two table views use a component-scoped three-page least-recently-used
cache. CDK virtualizes rows within each page and AG Grid uses a three-block
Infinite Row Model cache with row virtualization. Sort and filter operations
are disabled in AG Grid for the equivalent API contract. Each of the 15
repetitions runs all three views in a balanced rotating order with fresh
contexts and a second document in the same context for the warm visit.
Both in-memory caches start empty in the new document.
Compare the first page, next page and return to the first page, checking
the four expected fields of the first row and total before readiness.
For the two virtual views, the scroll-last phase additionally measures a
programmatic scroll to the bottom of the current page until the last record
intersects the viewport and the next animation-frame callback. It requires
zero additional API requests. The native table renders the whole page and
is measured for initial, Next and Previous.
Record DOM elements, rendered rows, network bytes, JavaScript/CSS
bytes, API requests, HTTP 304s and action-window long-task blocking
under the same CDP CPU and network constraints. The latter is a
lab measure distinct from Lighthouse TBT. Earlier Step 17–19 runs used
only two views, as documented in the optimization log.

For a diagnostic Chrome Performance capture, run the targeted benchmark with
`--trace`:

```sh
pnpm measure --label analytics-performance-trace --interaction analytics-chart --trace
node scripts/summarize-analytics-trace.mjs results/<index>-<label>-<short-sha>
```

The Chrome DevTools Protocol records timeline events and V8 CPU samples after
scenario setup. The benchmark still checks all chart coordinates. Compressed
trace JSON files are saved under `.lighthouse-reports/<run>/performance/` (local,
ignored by Git) and can be loaded in the Chrome DevTools Performance panel.
Using the measured production browser output, the analyzer aligns trace
timestamps to the ready-frame performance mark, identifies the renderer main
thread and measures the response-end-to-ready window. It attributes sampled
intervals to the compiled chart derivation and HTTP `parseBody` frames.
These inclusive sampling estimates include relevant descendants and are
subject to sampling resolution and tracing overhead. Timings from traced
runs are diagnostic; use untraced runs for performance comparisons.

Action-to-ready-frame starts at the first keydown or pointerdown timestamp
and ends on the frame after the expected DOM state is detected. This interval
includes the three-key input pacing where applicable. Chrome Event Timing
records are collected after paint with a 16 ms reporting threshold and a
200 ms delivery window. Each entry is retained with input delay, processing
time, presentation delay, and total duration. Presentation delay is floored
at zero when Chrome's duration rounding would make it negative. For each
event name and metric, the summary takes the largest observed value within
each repetition, then reports median, nearest-rank p75, and max across
repetitions with entries. Missing observations are shown through the sample
counts. For comparisons, each repetition contributes its longest observed
event with a nonzero `interactionId`. This lab metric excludes entries that
Chrome did not associate with an interaction. Long-task blocking time sums the portion after the first 50 ms of
each task that overlaps the action window. Attempted repetitions, including
failures, stay in the result.

`bundle.json` includes the raw and gzip level-9 sizes of initial JS and CSS
linked from the generated index. All raw samples record the environment and
measured full Git SHA. Each run creates a new
`results/<index>-<label>-<short-sha>/` directory. The index increases from
the highest existing index, and the label can contain lowercase letters,
numbers, and hyphens. The original Lighthouse loading results are archived
at [00-baseline-f98e289](../results/00-baseline-f98e289/summary.md).

Compare matching rows in two summaries from the same machine and browser
settings. Check sample counts and min/max before interpreting median changes.
Lighthouse JSON under `results/` contains trimmed audits. Complete reports
are gzipped under the ignored `.lighthouse-reports/<run-directory>/`.

These are lab measurements. Lighthouse uses simulated mobile throttling and the
interaction benchmark slows the desktop CPU via CDP and uses the loopback
network without simulation except for the separately configured Analytics chart scenario. Frame timing is a readiness proxy. Field INP
needs real user data. In development, add `?vitals=1` to log
attributed Web Vitals to the browser console.

The manual GitHub workflow uploads results as a workflow artifact.
The separate Lighthouse CI collection command is `pnpm build:prod` followed
by `pnpm lighthouse` and stores reports locally in `.lighthouseci/`.

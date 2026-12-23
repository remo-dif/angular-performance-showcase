# Optimization log

Measurements are from committed result folders only. Ranges are min–max across
the recorded repetitions; a change is clear only when the before and after
ranges do not overlap. Lighthouse uses near-deterministic simulated metrics
under comparable conditions. This is a lab comparison, not field INP.

## Dashboard measurement boundary

The earlier Dashboard Lighthouse runs measured a lightweight shell control.
The current Dashboard fetches a generated summary with product and order
counts, top categories by product count, and total and average order value.
Its request and render path changed. See [Reference point 2](#reference-point-2)
for the first measurements of this version.

## Step 0 — measurement tooling

- **What changed:** Added a compact interaction summary to the baseline report,
  regenerated from stored samples without measuring; added the run comparator.
- **Expected metrics:** No application performance change; tooling only.
- **Measured before/after:** Not applicable. No new measurement was run; the
  regenerated [baseline summary](../results/01-baseline-60816f2/summary.md)
  preserves the stored measurements.
- **Verdict:** Not applicable.
- **Surprises:** A self-comparison of the stored baseline correctly labels
  overlapping ranges as inconclusive; no performance measurement was run.

## Step 1 — images (`images`)

- **What changed:** Before the image fix, the benchmark setup was adjusted in a
  separate commit to wait for visible catalog images only. The previous wait
  required every distinct catalog image URL to load, which conflicts with the
  required lazy loading of offscreen images. The preceding code state is
  remeasured as `baseline-rebench` to keep the image comparison valid. The
  local image implementation generates 120px and 240px WebP/JPEG assets with
  Sharp, uses `NgOptimizedImage` with a local width-aware loader, prioritizes
  the first three images, and leaves the rest lazy. The 5,000-product count is
  unchanged. The image implementation was measured at `2f390a6`.
- **Expected metrics:** Products byte weight, image LCP, and time to interactive.
- **Measured before/after:** The initial rebench at SHA `97bd2e0` was superseded
  after commit messages were rewritten. The
  [idle rebench](../results/04-baseline-rebench-idle-4c9c7bc/summary.md) is the
  before reference: products total-byte-weight 12,966,564
  [12,966,564–12,966,564] bytes, LCP 23,327.31
  [23,324.28–23,333.76] ms, and interactive 24,955.18
  [24,952.40–24,961.26] ms. The
  [image run](../results/05-images-2f390a6/summary.md) measured 1,616,627
  [1,616,627–1,616,627] bytes, LCP 9,301.38
  [9,234.53–9,314.13] ms, and interactive 9,301.38
  [9,242.03–9,314.13] ms. All three primary metrics are clear improvements.
- **Verdict:** Clear improvement on the expected metrics.
- **Surprises:** The original baseline is not used as the image-step before
  value because the visible-image readiness condition changed. Same-tree
  rebenches at `97bd2e0` and `4c9c7bc` have overlapping interaction ranges.
  The
  [first rebench after the history rewrite](../results/03-baseline-rebench-after-rewrite-4c9c7bc/summary.md)
  was an outlier: its search, category, and three-key interaction medians were
  2,824 ms, 1,992 ms, and 248 ms, versus 944 ms, 528 ms, and 48 ms in the idle
  rebench. A post-run CPU check found Brave still active; after it was fully
  closed, the idle rebench's interaction ranges overlapped the earlier
  same-tree run. The first e2e attempt caught that Angular `ngSrcset` accepts
  density descriptors, not URL-plus-descriptor pairs; the implementation uses
  static density descriptors and a local loader. The `<picture>` fallback adds
  10,000 DOM elements: products DOM size rose from 75,054 to 85,054, and TBT
  rose from 392.00 [380.00–428.50] to 2,269.00 [2,229.00–2,353.00] ms. Category
  and navigation interaction durations also worsened clearly (528 to 864 ms
  and 336 to 544 ms, respectively). These regressions are recorded; they are
  not among this step's specified primary metrics.

## Step 2 — virtualization (`virtualization`)

- **What changed:** Added CDK fixed-size virtual scrolling (176px rows), keeping
  the filtered total in `product-count`. The viewport is keyboard focusable;
  list items expose their filtered position and total size to assistive
  technology. E2E coverage verifies the bounded rendered row count, tab focus,
  keyboard scrolling, and filtered list size.
- **Expected metrics:** Products DOM count, main-thread work, Lighthouse TBT,
  search and category presentation delay.
- **Measured before/after:** Compared with the committed image-step run, product
  DOM size fell from 85,054 to 147; main-thread work from 4,859.29
  [4,808.00–4,921.98] to 571.32 [561.96–586.47] ms; and TBT from 2,269.00
  [2,229.00–2,353.00] to 96.00 [93.00–97.00] ms. Search input presentation
  delay fell from 745.90 [537.40–941.30] to 15.90 [8.00–17.30] ms, and
  category keydown presentation delay from 112.70 [97.20–144.30] to 10.70
  [2.70–12.20] ms. These target changes are clear. However, products LCP
  increased from 9,301.38 [9,234.53–9,314.13] to 9,449.01
  [9,445.85–9,449.99] ms, and total byte weight from 1,616,627 to 1,660,775
  bytes; both regressions are clear by non-overlapping ranges.
- **Verdict:** Worse overall under the stop rule. The targeted virtualization
  metrics improved clearly, but products LCP and byte weight worsened clearly;
  stopped before Step 3. The cause of the LCP increase has not been verified.
- **Surprises:** Adding CDK increased the raw main bundle from 348,051 to
  392,199 bytes. The first e2e run caught `NgOptimizedImage` rejecting a
  changing `priority` input when virtual-scroll views are recycled. Separate
  static priority and non-priority image branches fixed it; the final unit,
  e2e, and production build checks pass.

## Step 3 — computed filtering (`computed-filter`)

- **What changed:** At `8ba9775`, Products computes and caches the filtered
  list from the query, category, and catalog signals. The template and
  keyboard navigation read the same result.
- **Expected metrics:** Search and category processing time and long-task
  blocking.
- **Measured before/after:** Compared the [step 3 run](../results/11-computed-filter-8ba9775/summary.md)
  with [reference-2](../results/07-reference-2-5189b65/summary.md).

  | Metric | Reference 2 median (min–max) | Step 3 median (min–max) |
  | --- | ---: | ---: |
  | Search input processing (ms) | 14.50 (13.80–17.00) | 12.60 (11.90–17.90) |
  | Books category keydown processing (ms) | 18.60 (17.80–21.00) | 18.00 (16.20–24.60) |
  | Three-key search input processing (ms) | 5.10 (3.70–5.90) | 5.20 (4.50–6.40) |
  | Products Lighthouse LCP (ms) | 3726.83 (3723.20–3739.63) | 3734.36 (3728.30–3742.32) |
  | Products Lighthouse TBT (ms) | 73.00 (70.00–86.00) | 78.00 (73.00–86.00) |

  Action-window blocking was 0 ms in every repetition of the three filtering
  scenarios in both runs. The main bundle grew from 416,024 to 416,028 raw
  bytes and from 123,026 to 123,027 gzip bytes.
- **Verdict:** The processing and Products loading ranges overlap. The run
  did not demonstrate a performance gain. Paused before Step 4 because the
  bundle grew and the Analytics timing shift was not reproduced against both
  references.
- **Surprises:** Analytics LCP reached 9569.12 (9567.29–9582.58) ms. Its range
  is above the first reference's 9560.77 (9558.70–9565.44) ms but overlaps
  the [repeat](../results/08-reference-2-repeat-5189b65/summary.md) at
  9561.05 (9557.77–9570.59) ms. The cause was not verified. All 21 Lighthouse
  acquisitions and 75 interaction repetitions completed without failures.

## Step 4 — track by ID (`track-by-id`)

- **What changed:** At `63b93bb`, `cdkVirtualFor` uses each product's stable
  ID as its tracking key. The key stays the same when the API service replaces
  preview objects with their counterparts from the full fixture.
- **Expected metrics:** Search and category processing and presentation time
  when the visible rows change identity.
- **Measured before/after:** The [step 4 run](../results/12-track-by-id-63b93bb/summary.md)
  is compared with [reference-2](../results/07-reference-2-5189b65/summary.md) and
  the preceding [step 3 run](../results/11-computed-filter-8ba9775/summary.md).

  | Metric | Reference 2 median (min–max) | Step 3 median (min–max) | Step 4 median (min–max) |
  | --- | ---: | ---: | ---: |
  | Search input processing (ms) | 14.50 (13.80–17.00) | 12.60 (11.90–17.90) | 13.40 (12.10–16.20) |
  | Search input presentation delay (ms) | 16.80 (15.30–25.20) | 18.20 (10.40–29.10) | 17.50 (16.30–23.70) |
  | Books category keydown processing (ms) | 18.60 (17.80–21.00) | 18.00 (16.20–24.60) | 19.40 (18.00–22.10) |
  | Books category keydown presentation delay (ms) | 11.10 (4.40–20.20) | 11.80 (5.90–19.60) | 11.30 (5.00–19.10) |
  | Products Lighthouse LCP (ms) | 3726.83 (3723.20–3739.63) | 3734.36 (3728.30–3742.32) | 3728.37 (3723.61–3778.43) |
  | Products Lighthouse TBT (ms) | 73.00 (70.00–86.00) | 78.00 (73.00–86.00) | 75.00 (70.00–125.00) |

  Main bundle size was 416,128 bytes raw and 123,058 bytes gzip. This is
  100 raw and 31 gzip bytes above Step 3, and 104 raw and 32 gzip bytes above
  Reference point 2.
- **Verdict:** Processing, presentation, LCP, and TBT ranges overlap both
  references. The only clear change among these guardrails is the increase in
  byte weight. Paused before Step 5.
- **Surprises:** The benchmark loads the full catalog before timing each
  interaction, so these results do not cover the preview-to-full replacement.
  Products TBT reached 125 ms in one acquisition. Its cause is unverified.
  All 21 Lighthouse acquisitions and 75 interaction repetitions completed.

## Step 5 — OnPush (`onpush`)

- **What changed:** At `64daa06`, Products opted into `OnPush`. Zone.js
  remains active, and catalog data, filters, and virtual row size are
  still driven by the existing signals.
- **Expected metrics:** Processing time and action-window blocking.
- **Measured before/after:** The [step 5 run](../results/13-onpush-64daa06/summary.md)
  is compared with [reference-2](../results/07-reference-2-5189b65/summary.md) and
  the preceding [step 4 run](../results/12-track-by-id-63b93bb/summary.md).

  | Metric | Reference 2 median (min–max) | Step 4 median (min–max) | Step 5 median (min–max) |
  | --- | ---: | ---: | ---: |
  | Search input processing (ms) | 14.50 (13.80–17.00) | 13.40 (12.10–16.20) | 13.30 (12.30–15.00) |
  | Books category keydown processing (ms) | 18.60 (17.80–21.00) | 19.40 (18.00–22.10) | 19.50 (17.70–20.80) |
  | Three-key search input processing (ms) | 5.10 (3.70–5.90) | 4.90 (4.30–7.30) | 5.30 (4.20–6.40) |
  | Products Lighthouse LCP (ms) | 3726.83 (3723.20–3739.63) | 3728.37 (3723.61–3778.43) | 3728.91 (3725.01–3730.25) |
  | Products Lighthouse TBT (ms) | 73.00 (70.00–86.00) | 75.00 (70.00–125.00) | 75.00 (72.00–77.00) |

  Action-window blocking was 0 ms in every repetition of the three filtering
  scenarios in all three runs. Main bundle size was 416,110 bytes raw and
  123,057 bytes gzip, 18 raw and 1 gzip bytes below Step 4, and 86 raw and
  31 gzip bytes above Reference point 2.
- **Verdict:** No clear timing change in the measured workflows. The timings
  overlap the preceding step and Reference point 2. The main bundle became
  slightly smaller relative to Step 4.
- **Surprises:** The measured filtering actions are handled inside Products,
  so these results do not isolate skipped checks on unrelated app activity.
  Typechecks, 9 unit tests, 12 Playwright tests, and the production build
  passed. The existing Products stylesheet budget warning remains. All 21
  Lighthouse acquisitions and 75 interaction repetitions completed.

## Step 6 — search debounce (`debounce`)

- **What changed:** At `4520ecb` the benchmark began waiting for the applied
  search query as well as the input value and result count. The query `cat`
  matches all 5,000 products, so the count can stay unchanged. At `a8af5df`
  the search input stayed immediate and the query was applied after 150 ms
  without typing. Category changes remained immediate.
- **Expected metrics:** Three-key processing and blocking; debounce may add
  time to final readiness. The single-key ready-frame may get longer because of
  the debounce delay; this is not tuned away.
- **Measured before/after:** The [instrumented baseline](../results/14-debounce-baseline-4520ecb/summary.md)
  and the [debounce experiment](../results/15-debounce-a8af5df/summary.md)
  use the same readiness rule. Earlier references use a different end
  condition for search, so the paired runs below isolate this change.

  | Metric | Baseline median (min–max) | Debounce median (min–max) |
  | --- | ---: | ---: |
  | Search ready frame (ms) | 35.00 (30.60–37.00) | 190.90 (185.80–200.00) |
  | Three-key search ready frame (ms) | 141.30 (136.20–149.50) | 288.60 (279.10–292.40) |
  | Search input processing (ms) | 13.80 (11.40–15.40) | 2.40 (2.10–2.80) |
  | Three-key search input processing (ms) | 5.10 (4.30–6.50) | 1.70 (1.20–2.80) |
  | Products Lighthouse LCP (ms) | 3725.85 (3722.21–3728.40) | 3727.37 (3722.23–3730.64) |
  | Products Lighthouse TBT (ms) | 72.00 (69.00–75.00) | 74.00 (69.00–78.00) |

  Search and three-key action-window blocking stayed at 0 ms in every
  repetition. Main bundle weight increased by 541 raw bytes and 145 gzip bytes.
- **Verdict:** The event handler finished sooner and the results appeared later.
  The ready-frame medians increased by 155.90 ms for one key and 147.30 ms
  for three keys, with disjoint ranges. Commit `0fce391` restored immediate
  search and retained the improved readiness check.
- **Surprises:** The single-key `input` processing statistic uses 7 Event Timing
  observations with debounce and 15 in the baseline. The threshold excludes
  short events. Both runs completed all 21 Lighthouse acquisitions and 75
  interaction repetitions. Typechecks, 9 unit tests, 12 Playwright tests,
  and the production build passed for the experiment.

## Step 7 — route lazy loading (`lazy-routes`)

- **What changed:** At `71b3e4d`, Products, Analytics, and Orders use
  `loadComponent`. The Dashboard remains the eager entry route.
- **Measured before/after:** The [immediate-search baseline](../results/14-debounce-baseline-4520ecb/summary.md)
  and the [lazy routes run](../results/16-lazy-routes-71b3e4d/summary.md) share the
  search readiness rule. Initial JS and CSS fell from 454,920 to 371,155 raw
  bytes and from 137,229 to 116,354 gzip bytes.

  | Metric | Baseline median (min–max) | Lazy routes median (min–max) |
  | --- | ---: | ---: |
  | Dashboard Lighthouse LCP (ms) | 3560.02 (3557.95–3566.60) | 3107.49 (3104.40–3111.39) |
  | Products Lighthouse LCP (ms) | 3725.85 (3722.21–3728.40) | 3713.67 (3708.37–3743.23) |
  | Products Lighthouse TBT (ms) | 72.00 (69.00–75.00) | 24.50 (20.50–42.50) |
  | Products main-thread work (ms) | 494.46 (479.57–505.21) | 530.90 (527.00–623.22) |
  | Analytics Lighthouse LCP (ms) | 9559.23 (9558.14–9565.74) | 9420.80 (9417.94–9431.84) |
  | First Analytics navigation to heading (ms) | 37.30 (36.10–40.80) | 123.60 (84.40–151.10) |
  | First Orders navigation to initial table (ms) | 84.90 (82.00–93.50) | 105.40 (98.40–123.40) |

  Lighthouse opens each route directly. Playwright starts the two navigation
  scenarios from Products. The Analytics endpoint is its heading. Chart
  readiness and Dashboard-to-Products navigation latency have not been
  benchmarked. All 21 Lighthouse acquisitions and 75 interactions completed.
- **Verdict:** Kept the route split for the smaller initial bundle and faster
  Dashboard and Analytics LCP. The first client-side visit to Analytics and
  Orders takes longer. Products has lower TBT and higher total main-thread work.
- **Workflow verification:** A production Playwright check confirmed separate
  requests for the three feature chunks when first visited. At 390 and 1440 px,
  keyboard navigation, active-route indication, direct links, and Back/Forward
  worked. A deliberately held Analytics chunk left the previous page visible
  without a pending-navigation cue. If this wait is noticeable under the
  planned browser network profile, measure route-level feedback separately.

## Reference point 3 — current zoneless application

The [reference-3 run](../results/17-reference-3-3024e28/summary.md) measures
`3024e28de23874f9602013c3cb3e425a9c567b30`, following the UX fixes, zoneless
runtime configuration, lazy Dashboard, and subsequent refactoring. All 21
Lighthouse acquisitions and 75 interaction repetitions completed. This is a
cumulative reference for the next experiments. Individual effects of the
intervening changes require paired measurements.

| Metric | Step 7 | Reference 3 |
| --- | ---: | ---: |
| Initial JS/CSS raw bytes | 371,155 | 322,275 |
| Initial JS/CSS gzip bytes | 116,354 | 101,692 |
| Dashboard LCP (ms) | 3,107.49 | 2,941.38 |
| Products LCP (ms) | 3,713.67 | 3,486.67 |
| Analytics LCP (ms) | 9,420.80 | 9,256.79 |
| Analytics total byte weight (bytes) | 1,635,080 | 1,586,823 |
| Analytics TBT (ms) | 17.50 | 16.50 |

Sources: [Step 7 summary](../results/16-lazy-routes-71b3e4d/summary.md),
[Reference 3 summary](../results/17-reference-3-3024e28/summary.md), and their
respective bundle JSON files. All five Reference 3 interaction scenarios
recorded zero action-window blocking and long tasks in every repetition.

- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Lighthouse 12.8.2,
  mobile simulated throttling and desktop Playwright 4× CPU slowdown. The
  machine was connected to AC (82% battery), no browser or Windows Update
  worker was observed, and 14 Node processes remained open. Five CPU load
  samples before the run were 1%, 0%, 2%, 0%, and 1%.
- **Verification:** 9 unit tests and 16 Playwright tests passed, and the
  production build succeeded. The initial Playwright attempt required
  reinstalling the pinned Chromium browser. The Products component stylesheet
  exceeded its 6.00 kB warning budget (7.75 kB).
- **Next experiment:** Reduce Analytics input to the order totals required by
  the existing chart. Establish chart readiness and parsing diagnostics before
  comparing. The current navigation benchmark ends at the Analytics heading,
  and the recorded Lighthouse LCP element is also the heading. Neither records
  the time until the chart is rendered. Use the same seeded values and chart
  geometry as correctness constraints.

## Step 8 — Analytics payload (`analytics-payload`)

- **What changed:** At `4413440`, Analytics requests the first 10,000 seeded
  order totals as a numeric JSON array. The complete order fixture remains
  available for test expectations and the existing paginated Orders flow.
  The chart retains all its coordinates, order, SVG geometry, loading and
  error states. The change does not add memoization or a worker.
- **Expected metrics:** Analytics data bytes, chart-ready latency and cold
  load LCP. The prior navigation benchmark ended at the heading. The new
  chart scenario measures the first frame after the polyline receives
  coordinates and asserts the exact geometry independently against
  `orders.json`.
- **Sources:** [Chart baseline](../results/18-analytics-chart-baseline-f7251f3/summary.md)
  measured tooling-only commit `f7251f3`; [Reference 3](../results/17-reference-3-3024e28/summary.md)
  supplies existing cold-load and interaction guardrails; the
  [payload run](../results/19-analytics-payload-4413440/summary.md) measures
  `441344053b564321ab1a20d9844c53f272481edc`. Both chart runs used 15 fresh
  pages, 4× CPU slowdown, 150 ms request latency, 204,800 bytes/s download
  and 84,375 bytes/s upload, with cache disabled after catalog setup.
  Lighthouse retained its simulated mobile configuration.

| Metric | Before median (min–max) | After median (min–max) |
| --- | ---: | ---: |
| Chart-ready frame (ms) | 6,731.50 (6,700.20–6,763.30) | 781.40 (766.60–789.50) |
| Data resource decoded bytes | 1,254,634 (1,254,634–1,254,634) | 45,112 (45,112–45,112) |
| Data resource transfer bytes | 1,254,934 (1,254,934–1,254,934) | 45,412 (45,412–45,412) |
| Data resource duration (ms) | 6,295.50 (6,277.30–6,315.80) | 385.70 (370.80–396.40) |
| Response end to ready frame (ms) | 55.00 (41.50–100.30) | 21.40 (19.10–24.70) |
| Analytics Lighthouse score | 71 (71–71) | 88 (88–88) |
| Analytics LCP (ms) | 9,256.79 (9,252.76–9,258.72) | 3,250.76 (3,250.16–3,252.88) |
| Analytics total byte weight | 1,586,823 (1,586,823–1,586,823) | 377,300 (377,300–377,300) |
| Analytics TBT (ms) | 16.50 (15.50–18.00) | 16.00 (15.00–16.50) |
| Analytics main-thread work (ms) | 388.44 (365.80–390.51) | 327.79 (302.97–348.94) |

- **Verdict:** Keep. Chart-ready time, data weight, data request duration,
  response-to-ready time and Analytics Lighthouse LCP improved with
  non-overlapping observed ranges. Chart interaction blocking and long tasks
  were zero in all repetitions before and after. The other route and
  interaction guardrails showed no clear regressions using the repository's
  range comparison rule; initial JS/CSS raw and gzip totals were unchanged
  (322,275 and 101,692 bytes). The residual response-to-ready interval
  includes parsing, Angular work and frame scheduling, so it does not
  isolate JSON parse time. A worker experiment would need trace evidence
  of a remaining CPU bottleneck.
- **Verification:** 9 unit tests, 18 e2e tests and production build passed.
  All 90 candidate interaction repetitions and 21 Lighthouse acquisitions
  completed. Products still signals its 7.75 kB component-style budget
  warning. The chart test verifies the 10,000 coordinates, the single compact
  data request, and the loading and error states.
- **Environment and recovery:** The reference and candidate use Chromium
  151.0.7922.34, Node 24.20.0 and the same machine. On AC power, no other
  browsers were observed; 14 Node processes remained open. Candidate
  pre-run CPU samples were 4%, 62%, 20%, 1%, and 2%; the transient load is
  a limitation. Dashboard acquisition 7 initially failed because Node
  rejected the Chrome debug port 5061. The six successful acquisitions and
  all interaction samples were preserved. The remaining 15 Lighthouse
  acquisitions were resumed against the verified same SHA and bundle,
  with the same audit configuration and available high debugging ports.
  See [recovery details](../results/19-analytics-payload-4413440/recovery.json).
  The runner now selects an available high debugging port for future runs.

## Step 9 — Analytics computed chart (`analytics-computed`)

- **What changed:** At `ac25838`, the chart's existing coordinate calculation
  became a read-only `computed()` signal dependent on the totals resource.
  The formula, SVG binding and compact data request are unchanged. A new
  unit test spies on each totals array's mapping operation and verifies a
  single calculation across repeated reads and change detection checks,
  including a reload with different totals and updated SVG coordinates.
- **Hypothesis:** Avoid recalculating the 10,000 coordinates during repeated
  reads of unchanged data. The existing chart-ready scenario still measures
  initial navigation and does not directly exercise repeated chart reads.
  The unit test verifies cache reuse and invalidation independently.

| Metric | Step 8 original | Computed full run | Control repeat | Computed repeat |
| --- | ---: | ---: | ---: | ---: |
| Chart-ready frame (ms) | 781.40 (766.60–789.50) | 825.10 (793.70–847.10) | 821.00 (791.80–864.00) | 811.90 (794.20–844.60) |
| Data resource duration (ms) | 385.70 (370.80–396.40) | 389.90 (386.00–404.30) | 390.70 (376.10–403.60) | 391.90 (372.80–401.70) |
| Response end to ready frame (ms) | 21.40 (19.10–24.70) | 25.70 (19.40–34.00) | 28.40 (20.10–38.50) | 25.60 (19.20–33.00) |
| Data resource decoded bytes | 45,112 | 45,112 | 45,112 | 45,112 |
| Action-window blocking (ms) | 0 | 0 | 0 | 0 |

Each column has 15 chart repetitions. Sources:
[Step 8](../results/19-analytics-payload-4413440/summary.md),
[Step 9 full](../results/20-analytics-computed-ac25838/summary.md),
[control repeat](../results/21-analytics-computed-control-6f9c6cd/summary.md),
[computed repeat](../results/22-analytics-computed-repeat-ac25838/summary.md).
The control repeat measures the step 8 application with subsequent tooling
and documentation commits (`6f9c6cd`); the computed runs measure
`ac258385ac42b35fa574b76ccb003e1bc5dca4a8`. All chart runs use 4× CPU
throttling and the same applied network and cache settings.

| Lighthouse Analytics metric | Step 8 | Computed full run |
| --- | ---: | ---: |
| Score | 88 | 88 |
| LCP (ms) | 3,250.76 | 3,259.03 |
| FCP / speed index (ms) | 2,743.58 | 2,746.67 |
| TBT (ms) | 16.00 | 17.50 |
| Main-thread work (ms) | 327.79 | 339.34 |
| Total byte weight (bytes) | 377,300 | 377,322 |

- **Verdict:** Keep the computed signal for verified cache reuse. The
  historical chart-ready ranges initially did not overlap. Repeating the
  control and candidate consecutively produced overlapping ranges for
  chart readiness, request duration and response-to-ready time. This
  indicates run-to-run variation and gives no clear first-load benefit.
  The original full comparison showed small increases in Analytics LCP
  (+8.27 ms), FCP and speed index (+3.09 ms), and 22 bytes of Lighthouse
  weight. TBT, main-thread work and non-Analytics route and interaction
  guardrails had overlapping ranges. Initial JS/CSS sizes were 322,275
  raw bytes for both builds and 101,692 versus 101,691 gzip bytes.
- **Verification:** 10 unit tests, 18 e2e tests and production build passed.
  The first unit test attempt hit recursive change detection under the
  Zone.js test setup; the Analytics fixture now explicitly uses zoneless
  change detection and emits the existing test-only Zone.js compatibility
  warning. A first e2e run timed out at the Products scrolling assertion
  (17/18 passed); the complete retry passed. A production build process
  exited with Windows error 3221225477 after bundle generation, then
  succeeded on retry. The Products stylesheet warning remains.
- **Measurement environment:** Chromium 151.0.7922.34, Node 24.20.0, same
  machine on AC power (99% battery at the full-run precheck). No interactive
  browser was observed; 17 Node processes remained open. CPU prechecks
  sampled 4%, 2%, 1%, 14%, 3% (full run), 5%, 3%, 6%, 5%, 10% (control),
  and 7%, 3%, 6%, 0%, 6% (computed repeat). All 90 full-run interactions,
  21 Lighthouse acquisitions and 30 targeted repeat interactions completed.
  All three new chart runs recorded zero actions with long-task blocking.

## Analytics Web Worker assessment

- **Question:** Is the current 10,000-point, 45,112-byte Analytics chart
  CPU-bound enough to justify moving JSON processing and coordinate
  generation to a dedicated worker?
- **Method:** [Trace benchmark](../results/23-analytics-performance-trace-58b0ecc/summary.md)
  and [analysis JSON](../results/23-analytics-performance-trace-58b0ecc/trace-analysis.json)
  contain 15 complete Chrome Performance captures at tooling commit
  `58b0eccb3df3107b5e0ae2bd24c2ee1d0b76fc9d`. The app uses the same
  measured bundle as Step 9. Chromium 151.0.7922.34, CPU 4×, 150 ms
  latency, 204,800 bytes/s download, 84,375 bytes/s upload, cache disabled
  after catalog preparation. The computer was on AC power (100% battery),
  with 18 Node processes and no interactive browser observed; sampled CPU
  load was 6%, 5%, 8%, 0%, 4%.
- **Attribution:** Align the renderer trace to `benchmark-ready-frame`.
  Clip and merge main-thread timeline events to avoid counting nested
  durations twice. V8 call-stack samples identify Angular's HTTP
  `parseBody` (which includes decoding and JSON parsing) and the precise
  compiled span of the computed chart derivation. These values estimate
  elapsed sampled time under throttling, not exact isolated CPU time.
  HTTP body processing appeared in 14 of 15 profiles and chart generation
  in all 15. A sample with no HTTP-body hit can miss a short operation.

| Diagnostic metric | Median (min–max), ms |
| --- | ---: |
| Action to chart-ready frame | 815.10 (807.10–848.60) |
| Action to data request start | 396.10 (376.70–420.20) |
| Data resource duration | 393.90 (388.00–411.40) |
| Response end to ready frame | 25.60 (24.00–31.80) |
| HTTP parseBody sampled interval | 0.58 (0.00–1.12) |
| Chart derivation sampled interval | 7.78 (6.12–10.72) |
| Combined body processing and chart derivation sampled interval | 8.35 (6.69–11.84) |
| Renderer occupied by main-thread tasks after response | 24.86 (22.76–28.77) |
| Style and layout after response | 5.87 (5.08–8.90) |
| Pre-paint, paint and layerization after response | 0.83 (0.51–1.23) |
| Longest main-thread task during action | 24.42 (22.07–29.17) |

- **Decision:** Defer a Web Worker. The sampled work eligible for
  offloading is approximately 8 ms per first chart load at 4× CPU
  slowdown, about 1% of the observed navigation-to-ready interval.
  Moving it may reduce main-thread occupancy, but the worker's startup
  and message-passing costs have not been measured. Style, layout and
  DOM updates remain on the main thread. None of the 15 measured
  interactions recorded a long task or action-window blocking; all
  verified the same 10,000 coordinates. There is no measured reason to
  add a worker to the current chart. Revisit for larger datasets,
  frequent recomputation or demonstrated contention on real devices.
- **Limitations:** Tracing adds overhead. These are diagnostic samples
  from one machine and a single navigation scenario; they do not
  establish field INP or actual worker performance. The prior
  untraced repeat remains the loading-performance reference. All 15
  compressed traces are retained locally under
  `.lighthouse-reports/23-analytics-performance-trace-58b0ecc/performance/`.
  Run 15 is representative of the median combined sampled interval.
  The production build and all 15 chart validations succeeded.
  No application behavior was changed during this assessment.

## Step 10 — HTTP cache (`http-cache`)

- **What changed:** At `159dded`, the production preview server serves Angular
  hashed JS/CSS with `public, max-age=31536000, immutable`, unversioned
  fixtures with `public, no-cache` and a content-derived SHA-256 ETag, and
  the HTML shell with its existing `no-store` policy. A matching conditional
  fixture request returns an empty 304 response with its validator and cache
  policy. Validators are reused while file metadata is unchanged; changed
  fixture contents generate a different ETag. The app code, payloads and
  bundle hashes are unchanged. This policy applies to the local production
  preview server, not the Angular development server or an external host.
- **Method:** [Baseline](../results/24-http-cache-baseline-5d742b6/summary.md)
  measured tooling-only commit `5d742b67459cae6bd7083f29f39db575052ae277`;
  [candidate](../results/25-http-cache-159dded/summary.md) measures
  `159dded97444469cffcf277257298435b00682f6`. Both ran
  `pnpm measure --label <label> --cache`, seven cold/warm pairs per route.
  Fresh browser context per pair, new document per visit, cache enabled,
  service workers blocked, desktop viewport, CPU 4×, 150 ms latency,
  204,800 bytes/s download and 84,375 bytes/s upload. The catalog expansion
  metric begins at the load-more pointer event; the other metrics begin at
  document navigation. Readiness asserts the expected fixture content.
  The run reports Resource Timing transfer bytes through the ready frame
  and CDP-reported HTTP 304 status. These byte values are the browser's
  reported sizes, including its response-header accounting.

### Time to ready frame (ms)

| Scenario | Baseline cold median (min–max) | Baseline warm median (min–max) | Optimized cold median (min–max) | Optimized warm median (min–max) |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 2,301.60 (2,290.30–2,329.40) | 2,313.70 (2,288.60–2,330.90) | 2,311.80 (2,298.70–2,449.00) | 567.70 (558.10–594.50) |
| Products preview | 2,962.30 (2,953.70–2,969.80) | 2,956.30 (2,938.00–2,997.00) | 2,945.70 (2,938.50–2,988.80) | 920.60 (912.80–969.30) |
| Analytics | 2,840.20 (2,821.00–2,856.00) | 2,834.70 (2,823.70–2,857.10) | 2,838.70 (2,821.30–2,856.10) | 727.60 (704.50–1,154.90) |
| Orders | 2,672.00 (2,649.40–2,689.30) | 2,668.90 (2,652.70–2,698.10) | 2,667.30 (2,659.00–2,691.70) | 737.20 (729.70–745.00) |
| Products full catalog | 6,117.10 (6,109.10–6,127.50) | 6,119.20 (6,108.50–6,130.90) | 6,120.80 (6,112.10–6,133.80) | 219.70 (213.70–224.30) |

### Transferred bytes and cache reuse

| Scenario | Baseline cold bytes | Baseline warm bytes | Optimized cold bytes | Optimized warm bytes | Optimized warm zero-transfer hits | Optimized warm 304s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Dashboard | 332,671 | 332,671 | 332,671 | 4,399 | 5 | 1 |
| Products preview | 394,936 | 394,936 | 394,936 | 5,599 | 5 | 5 |
| Analytics | 377,974 | 377,974 | 377,974 | 4,699 | 6 | 2 |
| Orders | 338,046 | 338,046 | 338,046 | 4,699 | 6 | 2 |
| Products full catalog | 1,211,056 | 1,211,056 | 1,211,056 | 300 | 0 | 1 |

All values are medians. Products preview transferred sizes vary with image
loading by the readiness frame; the raw results and summaries preserve
ranges. All four warm route visits transferred zero JS/CSS bytes on every
candidate repetition. All baseline visits had zero cache hits and zero
304 responses. Every candidate visit still checked the original fixture data.

- **Verdict:** Keep. All five cold timing ranges overlap, so the benchmark
  shows no clear change to cold loading. Every warm timing and transfer
  weight improved with non-overlapping ranges. The full catalog is
  revalidated instead of retransmitted. Analytics warm had one 1,154.90 ms
  observation; it is retained and its cause is unknown. The results describe
  the controlled browser navigation profile, not field Core Web Vitals.
- **Verification:** The production HTTP regression test passed, including
  immutable headers, fresh HTML, 304 headers and empty body, HEAD, same-size
  fixture replacement returning a new ETag and 200, and missing resource
  returning 404. Ten Angular unit tests, all 18 e2e tests and production build
  passed. The first e2e attempt had a Products virtual focus timeout
  (17/18 passed); the complete retry succeeded. The Products stylesheet
  still exceeds its warning budget, and the Analytics zoneless unit test
  emits the existing Zone.js test-polyfill warning.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, same Windows machine
  on AC power (100% battery); no interactive browser or Windows Update worker
  observed, six Node processes. Five precheck CPU samples: 3%, 2%, 3%, 20%,
  10% before baseline and 2%, 1%, 2%, 4%, 5% before candidate. All 56 pairs
  (112 visits) across baseline and candidate completed, plus the 28 catalog
  expansion actions. No Lighthouse runs were included in this targeted cache
  experiment.

## Step 11 — HTTP compression (`http-compression`)

- **What changed:** At `279c83a`, the production preview prepares smaller
  Gzip (level 6) and Brotli (quality 6) representations in memory for text
  assets of at least 1,024 bytes. It negotiates the client's
  Accept-Encoding preferences, prioritizes Brotli at equal quality, sets
  Content-Encoding and Vary appropriately, and derives fixture ETags from
  the selected representation bytes. File metadata changes invalidate
  cached representations. Images and small responses retain identity
  encoding, and byte ranges use the original representation. The HTML
  no-store policy, immutable bundle policy and fixture revalidation
  semantics remain active.
- **Method:** [Identity](../results/27-http-compression-identity-279c83a/summary.md),
  [Gzip](../results/26-http-compression-gzip-279c83a/summary.md), and
  [Brotli](../results/28-http-compression-br-279c83a/summary.md) were
  measured at the same commit
  `279c83aff5c259174270756ef636c0f3b0639f78`. Commands use
  `pnpm measure --label http-compression-<encoding> --cache --compression <encoding>`.
  Run order was Gzip, identity, Brotli. All modes preserve browser cache
  and use the same production app and readiness rules as Step 10
  (seven cold/warm pairs per route, desktop Chromium, 4× CPU, 150 ms
  latency, 204,800 bytes/s download and 84,375 bytes/s upload). The test
  verifies each eligible text response's actual encoding. The fresh
  identity run controls for the new server implementation.

### Time to ready frame (ms), median (min–max)

| Scenario | Identity cold | Gzip cold | Brotli cold | Identity warm | Gzip warm | Brotli warm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Dashboard | 2,321.4 (2,314.0–2,369.7) | 1,235.1 (1,214.7–1,267.0) | 1,206.4 (1,186.3–1,221.4) | 586.3 (565.8–596.6) | 562.3 (558.0–587.4) | 568.6 (558.9–586.1) |
| Products preview | 2,955.8 (2,943.5–2,968.3) | 1,654.5 (1,627.4–1,676.4) | 1,640.1 (1,608.6–1,658.2) | 1,025.6 (1,003.3–1,066.8) | 1,003.6 (972.7–1,157.1) | 998.3 (958.3–1,063.6) |
| Analytics | 2,843.4 (2,824.3–2,866.9) | 1,619.5 (1,616.1–1,655.2) | 1,604.1 (1,582.4–1,633.0) | 841.2 (788.0–871.6) | 716.8 (695.8–742.4) | 706.6 (701.3–742.5) |
| Orders | 2,671.9 (2,665.3–2,680.8) | 1,559.8 (1,541.1–1,696.6) | 1,551.0 (1,536.9–1,685.9) | 878.1 (805.9–925.1) | 732.4 (727.3–787.8) | 730.7 (706.2–754.8) |
| Products full catalog | 6,153.0 (6,147.5–6,176.2) | 588.1 (582.9–596.1) | 450.5 (444.6–453.0) | 231.2 (219.6–235.6) | 229.9 (224.2–233.3) | 229.9 (216.9–242.9) |

### Transferred bytes, median

| Scenario | Identity cold | Gzip cold | Brotli cold | Identity warm | Gzip warm | Brotli warm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Dashboard | 332,671 | 107,803 | 103,717 | 4,399 | 2,321 | 2,117 |
| Products preview | 394,936 | 127,603 | 123,164 | 5,599 | 3,221 | 3,017 |
| Analytics | 377,974 | 127,842 | 123,657 | 4,699 | 2,621 | 2,417 |
| Orders | 338,046 | 109,606 | 105,448 | 4,699 | 2,621 | 2,417 |
| Products full catalog | 1,211,056 | 78,060 | 50,614 | 300 | 300 | 300 |

- **Verdict:** Keep automatic negotiation with Brotli preferred and Gzip
  supported. Both compressed modes improve cold timing in every scenario
  with non-overlapping ranges versus identity. Brotli transfers fewer
  bytes than Gzip in every cold scenario. Their timing ranges overlap
  for the four initial page loads, while full catalog cold timing clearly
  favors Brotli. Warm timings overlap between the compressed modes in
  every scenario; the warm catalog remains one 304 and 300 transfer
  bytes. All warm initial visits have zero JS/CSS transfer bytes.
  Analytics and Orders warm timings are lower than the same-run identity
  control, but the prior Step 10 identity warm medians (727.60 and 737.20 ms)
  were already near these values. Treat the observed warm timings in
  context of run variability; cold transfer reductions are the primary
  benefit. Products preview image readiness can include different
  offscreen image requests, so the raw ranges remain visible in the results.
- **Preparation cost:** The environment records server start and
  representation preparation of 401.85 ms (Gzip), 402.08 ms (identity),
  and 432.54 ms (Brotli). Both compressed variants are prepared before
  navigation in all three modes. Browser measurements exclude that
  startup cost. This is a local production preview policy, with cached
  representations held in memory; deployment requires equivalent host
  compression. The test does not measure continuous compression CPU cost,
  because compression occurs before serving or when a text file changes.
- **Verification:** Both HTTP regression tests passed, including
  byte-for-byte decompression, Accept-Encoding preference and exclusion,
  representation-specific ETags and 304, same-size fixture replacement,
  HEAD, identity ranges, uncompressed images and immutable bundle policy.
  Ten Angular unit tests, 18 e2e tests and production build passed. The
  first complete E2E run had a Products virtual focus timeout (17/18
  passed); the complete retry passed. Existing stylesheet budget and
  test-only Zone.js warnings remain.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, same Windows
  machine on AC power (100% battery); no interactive browser or Windows
  Update worker observed, six Node processes. Pre-run CPU load samples
  were 1%, 0%, 5%, 2%, 4% (Gzip); 2%, 3%, 1%, 1%, 0% (identity); and
  3%, 4%, 3%, 3%, 1% (Brotli). All 84 pairs (168 initial visits) and 42
  full catalog actions completed. No Lighthouse runs were included in
  this targeted comparison. The Angular bundle hashes and raw sizes
  are identical across the three modes.

## Step 12 — Build-time Brotli 11 (`brotli-quality`)

- **Change:** `pnpm build:prod` now generates Brotli quality 11
  representations for eligible text resources in the sibling
  `dist/angular-performance-showcase/brotli/` directory, outside the
  preview's public document root. The manifest records original and compressed
  hashes and byte counts per asset. The preview loads matching precomputed
  bytes and prepares Gzip level 6. A missing, corrupt or changed Brotli
  artifact uses the quality-6 runtime fallback. Cache policy, content
  negotiation, ETags, identity ranges and binary image handling are preserved.
- **Method:** [Brotli 6](../results\29-brotli-6-9179f14/summary.md) and
  [Brotli 11](../results\30-brotli-11-9179f14/summary.md) both measure commit
  `9179f14e0640c898bd032da1022f1b164741be2e`. Run order was quality 6 then quality 11.
  Commands were `pnpm measure --label brotli-6 --cache --compression br --brotli-quality 6`
  and `pnpm measure --label brotli-11 --cache --compression br --brotli-quality 11`.
  Each run had seven cold/warm pairs per route, desktop Chromium,
  CPU 4×, 150 ms latency, 204,800 bytes/s download and 84,375 bytes/s upload.
  All 56 pairs (112 initial visits) and 28 full catalog actions succeeded.
  Every one of the 414 original asset hashes and the initial bundle reports
  matched. Each server loaded all 414 manifest entries with zero runtime
  fallback, and the benchmark asserted actual Brotli responses.

### Ready frame (ms), median (min–max)

| Scenario | Brotli 6 cold | Brotli 11 cold | Brotli 6 warm | Brotli 11 warm |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 1,216.2 (1,205.3–1,256.0) | 1,178.7 (1,169.5–1,200.8) | 591.2 (567.7–597.4) | 570.8 (559.7–628.8) |
| Products preview | 1,637.1 (1,625.8–1,729.4) | 1,588.8 (1,577.0–1,621.8) | 1,018.6 (912.3–1,081.8) | 989.2 (945.9–1,073.6) |
| Analytics | 1,638.0 (1,592.7–1,709.4) | 1,555.1 (1,539.4–1,573.6) | 746.3 (713.5–803.6) | 717.7 (700.9–726.5) |
| Orders | 1,580.6 (1,544.2–1,720.7) | 1,515.9 (1,503.1–1,540.1) | 758.3 (738.4–765.0) | 742.7 (727.3–763.4) |
| Products full catalog | 450.4 (446.9–458.7) | 389.7 (387.3–394.0) | 235.1 (222.5–246.0) | 232.9 (223.4–236.7) |

### Transferred bytes, median

| Scenario | Brotli 6 cold | Brotli 11 cold | Brotli 6 warm | Brotli 11 warm |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 103,717 | 95,518 | 2,117 | 1,954 |
| Products preview | 123,164 | 113,866 | 3,017 | 2,854 |
| Analytics | 123,657 | 113,299 | 2,417 | 2,254 |
| Orders | 105,448 | 97,150 | 2,417 | 2,254 |
| Products full catalog | 50,614 | 37,547 | 300 | 300 |

### Build and server preparation

| Metric | Brotli 6 | Brotli 11 |
| --- | ---: | ---: |
| Eligible original bytes | 4,192,190 | 4,192,190 |
| Encoded bytes across eligible assets | 556,782 | 468,091 |
| Full catalog encoded bytes | 50,314 | 37,247 |
| Total production build (ms), one run | 6,264.37 | 12,608.67 |
| Brotli preparation in production build (ms) | 1,603.19 | 7,729.26 |
| Server preparation (ms), one run | 108.99 | 144.32 |
| Repeated compression of existing build (ms), min–max (2 samples) | 567.83–618.57 | 6,184.23–6,689.51 |

Per-asset manifests are in [quality 6](../results\29-brotli-6-9179f14/brotli.json)
and [quality 11](../results\30-brotli-11-9179f14/brotli.json).
Two additional compression-only runs per quality
([6](../results\29-brotli-6-9179f14/build-repeat.json), [11](../results\30-brotli-11-9179f14/build-repeat.json))
used the existing browser output in order 11, 6, 6, 11. All encoded
hashes and byte counts reproduced exactly. These repeats exclude Angular
compilation and fixture generation. Build and startup timings are excluded
from browser readiness timings.

- **Verdict:** Keep quality 11 as the production build default. It reduced
  eligible encoded bytes by 15.9% and full catalog encoded bytes by
  26.0% versus quality 6. Cold ready-frame ranges were
  disjoint in favor of quality 11 across all five scenarios in this session.
  Warm timing ranges overlap across all scenarios. Warm initial visits
  transfer zero JS/CSS bytes and the warm full catalog remains one 304
  response with 300 transferred bytes. Product preview image completion
  varies slightly across repetitions. Quality 11 took longer to compress,
  including the repeated compression-only runs, and the cost is paid during
  the build. Both server preparation timings are single observations.
- **Environment and verification:** Node 24.20.0, Chromium 151.0.7922.34,
  Windows, Intel Core i7-13650HX. No Brave processes, seven Node processes
  before each run. CPU load samples were 5.7%, 0%, 2.8%, 1.2%, 7.9%
  before quality 6 and 14%, 9.9%, 0%, 1.9%, 0% before quality 11.
  Power source was not conclusively recorded. Three HTTP regression tests,
  ten Angular unit tests, 18 e2e tests and production build passed.
  The existing Products stylesheet budget and test-only Zone.js warnings
  remain. No Lighthouse measurement or external hosting was included.

## Step 13 — Live SQLite REST API (`sqlite-api`)

- **Change:** The Angular app requests five versioned HTTP endpoints for the
  Dashboard summary, the product preview and full catalog, Analytics order
  totals, and Orders pages. `scripts/api.mjs` seeds an in-memory SQLite
  database from the 5,000 canonical products and 20,000 canonical orders.
  Prepared SQL statements produce the response on each request. The API
  computes dashboard aggregates, selects the first 10,000 Analytics totals,
  and implements 50-order pagination with LIMIT/OFFSET and validated page
  numbers. Product filtering and virtual scrolling retain the existing
  behavior. The API is read-only and the database is reset on server start.
  Development uses the Angular proxy and production preview serves the
  backend and frontend on one origin.
- **Method:** [Fixture reference](../results\31-fixture-reference-4fd9832/summary.md),
  [live API](../results\32-sqlite-api-4fd9832/summary.md),
  [live API repeat](../results\33-sqlite-api-repeat-4fd9832/summary.md), and
  [fixture reference repeat](../results\34-fixture-reference-repeat-4fd9832/summary.md) were run
  in that order on `4fd98324bf72ee6a69e3aa3e603d78ac6af32472`.
  All four runs used the same Angular bundles, 414 static representation
  hashes, endpoint URLs, content, validation policy, and Brotli quality 6.
  Fixture mode maps those URLs to the precomputed JSON. Live mode queries
  SQLite and serializes and compresses the response on request, including
  Gzip and Brotli variants for negotiation. Both modes use ETag revalidation.
  The production build still defaults to Brotli 11 for static assets.
- **Settings:** `pnpm measure --label <label> --cache --compression br --brotli-quality 6 --data-source <fixtures|api>`.
  Seven cold/warm pairs per route per run, with CDP CPU throttling at 4×
  and network throttling at 150 ms latency, 204,800 bytes/s download and
  84,375 bytes/s upload. The browser starts a new context per pair, and
  service workers are disabled. All 112 pairs (224 initial visits) and 56
  full-catalog actions completed. Tables pool the two runs per source
  descriptively, giving 14 samples per source, scenario and cache state.
  Individual run distributions remain in the linked summaries.

### Ready frame (ms), median (min–max)

| Scenario | Fixtures cold | API cold | Fixtures warm | API warm |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 1,214.0 (1,197.7–1,375.3) | 1,222.5 (1,197.0–1,326.3) | 569.9 (542.5–634.9) | 583.0 (558.0–630.1) |
| Products preview | 1,635.3 (1,624.8–1,740.0) | 1,634.9 (1,613.9–1,661.7) | 983.7 (901.9–1,106.2) | 1,013.2 (940.3–1,048.7) |
| Analytics | 1,617.2 (1,599.9–1,652.6) | 1,609.0 (1,574.8–1,644.1) | 724.5 (696.3–776.1) | 709.6 (695.6–726.1) |
| Orders | 1,566.0 (1,533.2–1,706.1) | 1,549.8 (1,530.2–1,585.4) | 747.5 (719.4–837.4) | 738.1 (712.7–763.7) |
| Products full catalog | 450.5 (441.6–461.6) | 449.1 (440.5–456.1) | 227.1 (214.1–250.2) | 226.2 (213.3–238.2) |

### Primary JSON request browser TTFB (ms), median (min–max)

| Scenario | Fixtures cold | API cold | Fixtures warm | API warm |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 2.45 (0.80–4.50) | 2.80 (2.40–4.30) | 0.60 (0.50–1.30) | 1.40 (1.10–2.10) |
| Products preview | 0.60 (0.40–0.80) | 1.85 (1.60–2.90) | 0.50 (0.40–0.80) | 1.80 (1.50–2.50) |
| Analytics | 0.70 (0.50–1.00) | 6.70 (5.30–8.60) | 0.75 (0.40–1.00) | 6.10 (5.20–12.40) |
| Orders | 0.65 (0.50–1.00) | 1.40 (1.20–2.60) | 0.65 (0.40–1.00) | 1.45 (1.20–2.60) |
| Products full catalog | 0.55 (0.40–1.00) | 30.55 (26.30–45.30) | 0.50 (0.40–0.90) | 28.95 (25.10–38.50) |

### Primary JSON request response duration (ms), median (min–max)

| Scenario | Fixtures cold | API cold | Fixtures warm | API warm |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 159.70 (155.30–163.90) | 163.10 (153.30–172.30) | 167.50 (156.80–178.60) | 163.55 (157.10–179.00) |
| Products preview | 161.20 (156.90–168.30) | 161.00 (155.50–179.50) | 158.90 (156.40–167.80) | 157.60 (156.70–167.60) |
| Analytics | 256.35 (246.90–259.70) | 256.00 (249.80–269.40) | 160.10 (157.30–167.40) | 161.10 (156.90–168.60) |
| Orders | 158.55 (156.60–167.30) | 161.00 (156.80–168.50) | 160.35 (157.30–172.10) | 160.60 (156.90–167.40) |
| Products full catalog | 402.75 (399.30–407.20) | 403.20 (396.00–411.50) | 162.10 (157.90–172.50) | 163.50 (157.40–178.50) |

TTFB is the browser's Resource Timing `responseStart - requestStart`.
Response duration is `responseEnd - requestStart`. The emulated delay
is visible in the response duration even when the reported TTFB is much
shorter than the configured latency. These are local CDP measurements
and cannot establish remote-server RTT.

### Primary backend processing (ms), median (min–max)

| Scenario | Fixtures cold | API cold | Fixtures warm | API warm |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 0.15 (0.11–0.70) | 0.79 (0.72–2.19) | 0.13 (0.10–0.28) | 0.75 (0.72–1.23) |
| Products preview | 0.15 (0.11–0.20) | 1.42 (1.19–2.47) | 0.14 (0.11–0.30) | 1.37 (1.19–1.95) |
| Analytics | 0.19 (0.11–0.24) | 6.25 (4.90–8.00) | 0.20 (0.11–0.35) | 5.63 (4.69–11.65) |
| Orders | 0.17 (0.10–0.46) | 0.96 (0.86–1.89) | 0.17 (0.11–0.44) | 0.97 (0.85–1.64) |
| Products full catalog | 0.16 (0.11–0.23) | 29.89 (25.78–44.53) | 0.12 (0.10–0.22) | 28.50 (24.59–38.07) |

Server processing is the wire `Server-Timing: data;dur=...` value.
It includes fixture lookup or SQL, JSON serialization and compression
before sending the response. For the live full catalog, the cold medians
were 13.42 ms SQL and 16.07 ms serialization/compression. Warm medians
were 12.00 ms SQL and 15.54 ms serialization/compression. The live backend
currently performs this work before checking the representation ETag.

### Primary JSON resource sizes, identical in both modes

| Primary endpoint | Decoded bytes | Encoded bytes | Cold transfer bytes | Warm transfer bytes |
| --- | ---: | ---: | ---: | ---: |
| Dashboard | 275 | 275 | 575 | 300 |
| Products preview | 11,906 | 839 | 1,139 | 300 |
| Analytics | 45,112 | 19,365 | 19,665 | 300 |
| Orders | 3,037 | 525 | 825 | 300 |
| Products full catalog | 1,210,756 | 50,314 | 50,614 | 300 |

The 275-byte Dashboard response is intentionally below the compression
threshold. Every primary endpoint returned HTTP 200 on cold visits and
HTTP 304 on warm visits, with the same decoded and encoded byte sizes.
Every warm initial visit transferred zero JS/CSS bytes. The browser
records 300 transfer bytes for each primary cached JSON response
revalidation. Initial route transfer varies slightly for Products because
of offscreen image request completion. Full catalog transfer is identical.

- **Verdict:** Keep the live API to enable subsequent backend performance
  experiments. No ready-frame improvement or regression was established
  by this comparison. The pooled readiness ranges overlap for every
  scenario and cache state, and the per-run summaries remain available.
  The live API adds measurable server processing, especially for the
  complete 5,000-product response (29.89 ms cold and 28.50 ms warm median
  versus 0.16 and 0.12 ms for static lookup). Changing data transport alone
  leaves the delivered payload and client work equivalent in this test.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel
  Core i7-13650HX. AC power was confirmed before all four runs. Brave was
  closed and six preexisting Node processes were observed. Before the
  first fixture run, CPU samples were 0%, 3.5%, 1%, 8.4%, 1.8%.
  Before the first API run, two samples were 19.5% and 25.6% followed
  by a Windows performance-counter error. The repeat used WMI sampling:
  16%, 23%, 16%, 0%, 20% (API) and 22%, 24%, 53%, 5%, 27% (fixtures).
  All runs are retained. Background load varied, so small readiness
  differences cannot be attributed to the data source. Server startup
  and database seeding occurred before browser measurements.
- **Verification:** Four HTTP tests passed, including byte-for-byte JSON
  parity for all endpoints and first, second and final order pages,
  validation errors, content negotiation, HEAD and conditional requests.
  Ten Angular unit tests, 18 end-to-end tests, and all 16 cache benchmark
  tests passed. The final default Brotli 11 build and HTTP suite were
  repeated successfully. HTTP regression tests are included in CI.
  Existing stylesheet budget and test-only Zone.js warnings remain.
  These experiments cover a local read-only, in-memory database and
  single-browser-session traffic. Remote database or deployment latency,
  concurrent users and Lighthouse were outside this measurement.

## Step 14 — Server-side product search and filtering (`product-search`)

- **Change:** `GET /api/v1/products` accepts optional `q` and
  `category` parameters. SQLite binds the parameters in a prepared statement,
  uses literal substring matching against normalized name, description and
  category fields, intersects the selected category, and preserves catalog
  ordering. The API returns all matching products to the existing virtual
  list. Angular uses a component-owned reactive HTTP resource for the server
  mode, cancelling obsolete browser requests as the criteria change.
  Search results, retry, no-match state, category options, image rendering
  and focus behavior were checked. Clearing server filters restores the
  preview if the full catalog has not been explicitly requested.
  `/products?search-mode=client` retains the previous client-side filtering
  model and the normal default uses server search. The existing interaction
  benchmark explicitly selects the client mode for historical comparisons.
- **Method:** [Paired product search results](../results\35-product-search-7b8c9cb/summary.md)
  measure `7b8c9cb4dae52a3a71d7d86ae942f150e82d4f82`. The command was
  `pnpm measure --label product-search --search --compression br`.
  Both modes used the same build, live SQLite backend, products, cache
  policy, CPU 4× and network settings (150 ms latency, 204,800 bytes/s
  download and 84,375 bytes/s upload). Static assets use Brotli 11 while
  live API responses use Brotli 6. The first action starts from the loaded
  50-product preview in a fresh browser context. The repeat action clears
  and then reapplies the same filter in that document. Client mode retains
  the complete catalog in memory and server mode uses HTTP revalidation.
  The evaluator checks the independently derived count, first visible
  row, applied query/category and ARIA list size, and records the next
  animation-frame callback from the first input/change event. No debounce
  was introduced in either mode. The `cat` scenario types each of three
  keys with 50 ms pacing, and its final query matches all 5,000 products.
  Mode order alternates per repetition, with 15 pairs per scenario.
  All 60 paired repetitions (120 fresh contexts and 240 actions) completed.

### Action to ready frame (ms), median (min–max)

| Scenario | Client cold | Server cold | Client warm | Server warm |
| --- | ---: | ---: | ---: | ---: |
| Narrow query | 472.9 (457.6–480.3) | 207.6 (195.8–226.1) | 16.0 (13.2–21.3) | 197.2 (185.4–208.0) |
| Broad query | 485.6 (463.3–493.9) | 333.2 (309.5–343.8) | 18.2 (15.3–21.5) | 214.4 (195.0–224.1) |
| Books category | 483.7 (466.0–500.5) | 263.5 (250.2–274.2) | 16.9 (16.1–21.8) | 210.4 (198.2–224.6) |
| Three-key query | 470.5 (459.5–486.3) | 601.3 (579.0–628.8) | 138.6 (131.0–145.2) | 369.9 (341.2–378.5) |

### First-filter API transfer (bytes), median

| Scenario | Match count | Client cold transfer | Server cold transfer | Reduction |
| --- | ---: | ---: | ---: | ---: |
| Narrow query | 1 | 50,614 | 540 | 98.9% |
| Broad query | 2,084 | 50,614 | 22,434 | 55.7% |
| Books category | 1,000 | 50,614 | 10,459 | 79.3% |
| Three-key query | 5,000 | 50,614 | 50,614 | 0.0% |

### API decoded body bytes, median

| Scenario | Client cold | Server cold | Client warm | Server warm |
| --- | ---: | ---: | ---: | ---: |
| Narrow query | 1,210,756 | 240 | 0 | 240 |
| Broad query | 1,210,756 | 511,934 | 0 | 511,934 |
| Books category | 1,210,756 | 233,171 | 0 | 233,171 |
| Three-key query | 1,210,756 | 1,210,756 | 0 | 1,210,756 |

All client-mode initial actions request the full catalog once and transfer
50,614 bytes, while repeat actions issue no API request and transfer
zero bytes. The three selective server scenarios issue one request each
time. All server warm final requests return 304, transferring 300 bytes
per action (header estimate in Resource Timing) and no newly received
response body bytes in CDP. The server still returns cached decoded
JSON to Angular for parsing. The three-key server scenario issues three
requests and cancels two per action, with 30 canceled requests across
15 cold actions and 30 across 15 warm actions. CDP reports no received
body bytes for the canceled intermediate requests in these samples.
A browser cancellation does not establish that SQLite work was interrupted.
No action-window long tasks or blocking were observed in the 240 actions.

- **Verdict:** The first selective filters show non-overlapping ready-frame
  ranges in favor of server search. The narrow, broad and Books scenarios
  cut median duration by 56.1%,
  31.4% and 45.5% respectively.
  The three-key query shows a regression in both cache states and the
  same cold payload because all 5,000 products match. Client repeat
  actions are faster in every scenario once the complete data is resident
  in memory. Keep the requested server default for selective cold
  searches and retain the explicit client control. There is no general
  speedup across all interactions. The measurements expose the cost of
  repeated network access and of queries with very broad matches.
- **Verification:** Five HTTP tests passed, including client-vs-SQL equality
  for narrow, broad, category, intersection, no-result, case-insensitive
  matching of the fixture text, and literal percent/underscore and
  SQL-like inputs. Eleven Angular unit tests (including cancellation),
  19 end-to-end tests, four paired benchmark tests and the production
  build passed. Existing stylesheet budget and test-only Zone.js warnings
  remain.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel
  Core i7-13650HX. AC power confirmed. Brave and TiWorker were absent,
  and six Node processes were observed. Before the run the CPU samples
  were 16.1%, 17.2%, and 23.1%, followed by a Windows performance-counter
  error. The paired alternating order limits ordering bias but does not
  control background load. No Lighthouse, field INP, remote database
  latency or concurrent-user throughput was measured. The ready-frame
  endpoint is a DOM readiness proxy and does not include subsequent paint.

## Step 15 — Server search debounce (`search-debounce`)

- **Change:** Server text search now waits 150 ms after the last
  normalized query change before starting its HTTP request. While text
  is pending, the component cancels the previous HTTP resource, shows
  loading and avoids presenting stale results as the new query's matches.
  Clearing text and selecting a category apply immediately, including
  a category change during a pending text delay. The timer is cleared on
  component destruction. Retrying an error does not add a debounce delay.
  `/products?search-mode=server&search-debounce=0` selects immediate
  search, while the existing client search remains selectable.
- **Method:** [Paired debounce results](../results\36-search-debounce-74fcd05/summary.md)
  measure `74fcd05a073ce4988a55ea8fe237e82db490bb2d`. The command was
  `pnpm measure --label search-debounce --search --search-debounce --compression br`.
  Both modes used the same production build, live SQLite API, matching
  rules, cache policy, CPU 4× and CDP network conditions (150 ms latency,
  204,800 bytes/s download, 84,375 bytes/s upload). Static assets use
  Brotli 11 and dynamic API responses use Brotli 6. The four scenarios
  include a single selective text input, immediate category selection,
  and three-key sequences `cat` and `499` with 50 ms key pacing.
  The evaluator checks the independently derived count, first visible
  row, applied query/category and ARIA list size. The first action
  starts from the preview in a fresh context. The repeat action clears
  and reapplies the same filter in that document. Mode order alternates.
  All 60 paired repetitions (120 contexts, 240 actions) completed.
  The browser reports both first-input-to-ready and last-input-to-ready
  intervals, including debounce and network time.

### Action to ready frame (ms), median (min–max)

| Scenario | Immediate cold | Debounced cold | Immediate warm | Debounced warm |
| --- | ---: | ---: | ---: | ---: |
| Single query (1 match) | 206.3 (193.6–217.1) | 356.7 (344.1–364.1) | 197.2 (186.4–205.7) | 351.2 (339.1–360.5) |
| Books category (1,000 matches) | 262.6 (255.6–276.7) | 261.5 (255.2–273.0) | 207.4 (199.4–217.7) | 209.2 (200.3–217.3) |
| Three keys cat (5,000 matches) | 600.1 (581.9–622.9) | 748.9 (727.5–774.4) | 371.7 (348.6–387.6) | 535.3 (494.1–559.3) |
| Three keys 499 (15 matches) | 333.6 (315.4–340.6) | 483.3 (470.1–502.0) | 329.4 (322.6–340.5) | 478.7 (469.9–490.5) |

### Last input to ready frame (ms), median (min–max)

| Scenario | Immediate cold | Debounced cold | Immediate warm | Debounced warm |
| --- | ---: | ---: | ---: | ---: |
| Single query (1 match) | 206.3 (193.6–217.1) | 356.7 (344.1–364.1) | 197.2 (186.4–205.7) | 351.2 (339.1–360.5) |
| Books category (1,000 matches) | 262.6 (255.6–276.7) | 261.5 (255.2–273.0) | 207.4 (199.4–217.7) | 209.2 (200.3–217.3) |
| Three keys cat (5,000 matches) | 477.8 (456.3–488.8) | 620.4 (607.3–649.9) | 248.9 (232.2–259.9) | 409.3 (378.5–434.8) |
| Three keys 499 (15 matches) | 207.8 (193.6–217.3) | 353.8 (348.0–368.9) | 206.2 (191.8–213.5) | 351.2 (346.1–365.0) |

### Completed backend searches per action, median (min–max)

| Scenario | Immediate cold | Debounced cold | Immediate warm | Debounced warm |
| --- | ---: | ---: | ---: | ---: |
| Single query (1 match) | 1 (1–1) | 1 (1–1) | 1 (1–1) | 1 (1–1) |
| Books category (1,000 matches) | 1 (1–1) | 1 (1–1) | 1 (1–1) | 1 (1–1) |
| Three keys cat (5,000 matches) | 3 (3–3) | 1 (1–1) | 3 (3–3) | 1 (1–1) |
| Three keys 499 (15 matches) | 3 (3–3) | 1 (1–1) | 3 (3–3) | 1 (1–1) |

### Summed backend preparation per action (ms), median (min–max)

| Scenario | Immediate cold | Debounced cold | Immediate warm | Debounced warm |
| --- | ---: | ---: | ---: | ---: |
| Single query (1 match) | 0.65 (0.62–1.99) | 0.72 (0.60–2.31) | 0.72 (0.61–2.05) | 0.71 (0.60–2.08) |
| Books category (1,000 matches) | 6.93 (5.70–8.88) | 7.13 (5.70–9.99) | 7.03 (6.32–11.20) | 7.22 (5.62–9.34) |
| Three keys cat (5,000 matches) | 101.53 (87.95–137.87) | 35.89 (23.96–42.73) | 99.90 (89.99–138.72) | 34.04 (24.47–45.17) |
| Three keys 499 (15 matches) | 19.48 (16.79–29.58) | 1.52 (1.28–3.01) | 19.05 (14.99–24.43) | 1.49 (1.35–2.12) |

The benchmark-only observer tags each filtered API request with its action
ID and records completed SQL and JSON serialization/compression elapsed
durations in [api-observations.json](../results\36-search-debounce-74fcd05/api-observations.json).
We verified all 240 action IDs and all 360 completed backend
preparations against the browser request records. All three requests
in each immediate three-key action completed backend preparation, even
though the browser canceled two. With debounce, each such action
completed one request. Across these four equally weighted scenarios,
immediate search completed 240 backend searches
and debounced search completed 120.
The summed elapsed duration measures work across the requests and is not
CPU time or a throughput benchmark.

### API transfer bytes, median

| Scenario | Immediate cold | Debounced cold | Immediate warm | Debounced warm |
| --- | ---: | ---: | ---: | ---: |
| Single query (1 match) | 540 | 540 | 300 | 300 |
| Books category (1,000 matches) | 10,459 | 10,459 | 300 | 300 |
| Three keys cat (5,000 matches) | 50,614 | 50,614 | 300 | 300 |
| Three keys 499 (15 matches) | 713 | 713 | 300 | 300 |

Every mode and scenario transfers the same bytes at each cache state.
The canceled intermediate responses did not deliver response-body bytes
according to CDP. All warm final requests returned HTTP 304. There were
3 action samples with observed long tasks and the maximum
action-window blocking was 4.0 ms. No consistent long-task
improvement was established.

- **Verdict:** Keep the requested 150 ms text debounce to reduce backend
  work during rapid input. Both three-key scenarios consistently reduced
  completed searches from three to one (66.7%). Median summed backend
  preparation fell by 64.7% cold and
  65.9% warm for `cat`, and by
  92.2% cold and
  92.2% warm for `499`.
  The trade-off is slower text-result readiness by roughly the
  configured delay, including the single-query scenario which saves
  no request. Category readiness ranges overlap because the category
  path bypasses the timer. The measured benefit is reduced backend
  work and request count. Browser transfer bytes were unchanged.
- **Verification:** Five HTTP tests, 11 Angular unit tests, 20 E2E tests
  and all four paired benchmark tests passed. A browser-clock test
  verified the 150 ms timer, reset on new text, immediate clearing,
  immediate category changes and the pending loading state. Production
  build passed. Existing stylesheet budget and test-only Zone.js
  warnings remain.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel
  Core i7-13650HX. AC power confirmed. Brave and TiWorker were absent
  and six Node processes were observed. Five WMI CPU samples before
  the run were 0%, 0%, 7%, 18%, 19%. Paired alternating order controls
  part of the run-order effect. The timings are local lab results
  and the ready-frame proxy precedes paint. No Lighthouse, field INP,
  remote backend or concurrent load measurement was performed.

## Step 16 — Server-paginated virtual catalog and Products facade (`product-pagination`)

- **Change:** The read-only `GET /api/v1/products/pages` accepts
  page, query and category, and returns total, page, pageSize and up to
  50 matching products. SQLite computes the filtered count and uses
  stable ordinal ordering with LIMIT/OFFSET. The first unfiltered page
  is seeded from the existing 50-product preview. The virtual viewport
  maintains the total logical row count while the page store loads the
  rendered range and a five-row lookahead. Pending offscreen and
  obsolete filter requests are canceled, duplicate page requests are
  coalesced and loaded pages are retained for the active filter. A
  filter change resets the page cache. Unloaded rows use fixed-size
  placeholders hidden from assistive technology. Loaded rows have
  stable product IDs, global ARIA positions and the full result count.
  Keyboard navigation can fetch an unloaded page and skip unavailable
  items before focusing the target button. A failed page has a retry
  action.
- **Architecture:** A component-scoped `ProductsFacade` exposes
  read-only search and category signals, result state, debounce,
  navigation-independent pagination actions and error recovery. It
  delegates to the existing ProductService and ProductPageStore. The
  component handles only viewport, rendering and focus, following the
  [Angular Facade Pattern](https://angular.love/angular-facade-pattern)
  described in the linked article. The full-result and client modes
  remain available for controlled comparisons.
- **Method:** [Paired product pagination results](../results\37-product-pagination-7754319/summary.md)
  measure `77543197309d4557c27ae9a5f87b59ff84a00293`. The command was
  `pnpm measure --label product-pagination --pagination --compression br`.
  Both modes used the same build, live backend, 50-product preview,
  150 ms text debounce, viewport geometry, CPU 4× and CDP network
  conditions (150 ms latency, 204,800 bytes/s download, 84,375 bytes/s
  upload). Two scenarios cover an unfiltered deep jump to index 3,070,
  and search query `1` (2,084 matches) followed by a jump to index 1,370
  within those results. The old preview's scroll is continued to the
  intended target after the full download. The warm jump goes back to
  the first row and then revisits the same index in the same document.
  The warm search clears and reapplies the same query. The evaluator
  checks visible target product identity, index and ARIA result count
  before the next animation-frame callback. API transfer includes
  completed page prefetches belonging to each phase, even those finishing
  after the ready frame. Each scenario alternated the full/paged order
  across 15 pairs. All 30 pairs, 60 browser contexts and 240 recorded
  phases completed.

### Ready frame (ms), median (min–max)

| Scenario | Full-result mode | Paged mode |
| --- | ---: | ---: |
| Browse initial preview | 1,511.0 (1,458.1–1,586.2) | 1,500.8 (1,460.2–1,581.5) |
| Browse cold jump to Product 3071 | 560.6 (548.3–571.6) | 207.5 (202.0–229.8) |
| Browse repeat jump | 16.9 (12.0–22.1) | 18.7 (12.6–29.8) |
| Search initial preview | 1,484.5 (1,455.0–1,540.5) | 1,475.7 (1,434.2–1,541.9) |
| First search (2,084 matches) | 471.2 (458.9–497.0) | 351.5 (342.1–365.7) |
| First filtered jump to Product 2180 | 22.7 (19.4–27.3) | 201.2 (190.3–217.5) |
| Filtered repeat jump | 14.2 (11.3–21.7) | 15.9 (13.8–20.3) |
| Repeat search after clearing | 358.3 (345.2–375.3) | 339.7 (331.7–350.3) |

### Product API transfer bytes, median

| Scenario | Full-result mode | Paged mode |
| --- | ---: | ---: |
| Browse initial preview | 1,139 | 1,139 |
| Browse cold jump to Product 3071 | 50,614 | 1,096 |
| Browse repeat jump | 0 | 0 |
| Search initial preview | 1,139 | 1,139 |
| First search (2,084 matches) | 22,434 | 1,134 |
| First filtered jump to Product 2180 | 0 | 1,152 |
| Filtered repeat jump | 0 | 0 |
| Repeat search after clearing | 300 | 300 |

### Actual loaded product objects after the phase, median

| Scenario | Full-result mode | Paged mode |
| --- | ---: | ---: |
| Browse initial preview | 50 | 50 |
| Browse cold jump to Product 3071 | 5,000 | 100 |
| Browse repeat jump | 5,000 | 100 |
| Search initial preview | 50 | 50 |
| First search (2,084 matches) | 2,084 | 50 |
| First filtered jump to Product 2180 | 2,084 | 100 |
| Filtered repeat jump | 2,084 | 100 |
| Repeat search after clearing | 2,084 | 50 |

Loaded object count excludes placeholder slots and is not a heap-memory
measurement. The cold unfiltered jump reduces transferred product bytes
by 97.8% and readiness by
63.0%. The first filter reduces
transfer by 94.9% and
readiness by 25.4%.
Its decoded API body falls from 511,934 to 12,156 bytes. Every repeat
jump issues zero product requests in both modes. Reapplying the same
filter produces one HTTP 304 in each mode, with 300 estimated transfer
bytes and the corresponding cached decoded body.

The first filtered jump needs one additional page request in paged mode.
The sum of first-filter and first-filtered-jump action intervals is
492.8 ms full and
550.4 ms paged. Their summed
transfers are 22,434 and
2,286 bytes. These sums
exclude time between the separately measured actions.

- **Verdict:** Keep on-demand pagination as the normal server mode.
  The first unfiltered deep jump and broad first-filter readiness have
  disjoint observed ranges in favor of pagination. The initial preview
  and already-loaded repeat-jump ranges overlap. The full-result mode
  reaches a previously unloaded filtered index sooner because it
  previously loaded the entire filtered response. Pagination defers
  that cost and substantially reduces delivered data and resident
  product objects. The measured combined filter-plus-first-jump time
  is higher for the paged mode, with substantially lower transfer.
  Full-result comparison mode remains available using
  `/products?catalog-mode=full`. There is no universal timing gain.
- **Verification:** Six HTTP tests include page count, ordering, page
  boundaries, empty responses, validation and ETag revalidation.
  Thirteen unit tests include deduplication, cancellation of superseded
  ranges and retry. The final 23-test E2E suite passed, including
  distant jumps, page cache reuse, filtered last row, page failure
  recovery, keyboard navigation across an unloaded page and disabled
  rows, root text sizing, image recycling and debounce.
  Earlier E2E attempts found the last-row test positioned before the
  end and a rapid sequential Tab test racing the asynchronous focus
  transition. The final tests explicitly scroll to the end and await
  each focus transition. Production build and both pagination benchmark
  tests passed. Existing stylesheet budget and test-only Zone.js warnings
  remain.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel
  Core i7-13650HX. AC power confirmed. Seventeen Brave processes and seven
  Node processes were observed before measurement. WMI CPU samples were
  6%, 18%, 3%, 20%, 5%. The paired alternating order limits ordering bias
  but interactive browser activity and background load were not
  eliminated. These are local desktop-browser lab results with throttling.
  Remote backend latency, field metrics and concurrent load were not measured.

## Step 17 — AG Grid Community Orders (`orders-grid`)

- **Measured commit:** `9bb83a6e5b27f39fec6111893f6dc9c8fcb2c1a4`.
- **Results:** [summary](../results/38-orders-grid-9bb83a6/summary.md),
  [raw paired repetitions](../results/38-orders-grid-9bb83a6/orders-grid/comparison.json),
  [bundle inventory](../results/38-orders-grid-9bb83a6/bundle.json).
- **Change:** Add the lazy `/orders/grid` route with AG Grid Community 37.0.0,
  Infinite Row Model and a scoped Orders facade. Both views request 50 orders
  per page from the same SQLite endpoint and provide Previous and Next controls.
  The grid keeps up to three blocks in its cache and renders the visible rows
  with a small buffer. Sorting and filtering are disabled in this comparison.
  The table remains the default `/orders` view, with a link to the grid.
- **Protocol:** `pnpm measure --label orders-grid --orders-grid --compression br`.
  Fifteen paired repetitions alternate the order of the variants. Each variant
  starts with a fresh desktop Chromium context, then opens a second document
  using that context's HTTP cache. Both visits measure initial readiness,
  Next and Previous, with 4× CPU throttling, 150 ms simulated network latency,
  204,800 B/s download and 84,375 B/s upload. Static assets use Brotli 11 and
  API responses use Brotli 6. All 15 pairs (180 phase samples) completed.
  Readiness checks the first order's four fields and the expected count and
  records the next animation-frame callback. Action timing starts at pointerdown.
  HTTP transfer sizes derive from Resource Timing. Window blocking measures
  long-task time beyond 50 ms intersecting the measurement window.

### Ready-frame timings (median, min–max, ms)

| Visit and action | Table | AG Grid |
| --- | ---: | ---: |
| Cold initial | 1,580.80 (1,558.40–1,628.60) | 2,854.40 (2,814.50–3,098.30) |
| Cold Next | 207.00 (200.80–226.50) | 258.60 (238.00–314.40) |
| Cold Previous | 203.90 (197.10–223.60) | 27.70 (22.10–45.30) |
| Warm initial | 959.10 (869.10–1,266.90) | 1,284.50 (1,167.80–1,603.40) |
| Warm Next | 218.80 (202.40–249.90) | 254.00 (239.00–296.20) |
| Warm Previous | 211.70 (198.60–243.50) | 29.40 (21.40–60.50) |

### Initial loading and rendering (median)

| Metric | Table | AG Grid |
| --- | ---: | ---: |
| Cold total transfer (bytes) | 98,473 | 302,718 |
| Cold JS/CSS transfer (bytes) | 95,402 | 299,647 |
| JS/CSS decoded (bytes) | 328,808 | 1,226,784 |
| Warm total transfer (bytes) | 2,271 | 2,271 |
| Cold API transfer (bytes) | 825 | 825 |
| DOM elements | 518 | 287 |
| Rendered order rows | 50 | 13 |
| Cold window blocking (ms) | 176 | 354 |
| Warm window blocking (ms) | 266 | 498 |

Every initial and Next phase requested one page in both views. The table
revalidated the previous page with one HTTP 304 (300 estimated transfer bytes)
in every visit. The grid reused the previous in-memory block with zero API
requests, zero transferred bytes and a much shorter ready-frame interval.
The grid reduced the rendered row count by 74% and DOM element count by
44.6%. At cold startup it transferred 204,245 additional bytes and its
median initial readiness was 80.6% slower. Warm startup had identical
transfer but higher median readiness and window blocking for the grid.

- **Verdict:** Keep the existing responsive table as the default. AG Grid is
  useful for returning to cached pages and limiting the rendered rows, but
  the observed initial loading cost is important for this use case. Cold
  initial, cold Next and Previous ranges are disjoint. Warm initial and
  warm Next ranges overlap, while warm Previous ranges are disjoint in
  favor of the grid. The views differ in presentation and cache strategy,
  so these results describe the integrated alternatives rather than a
  virtualization-only effect.
- **Verification:** Fifteen unit tests and six HTTP tests passed. The added
  E2E cases cover mobile navigation, row virtualization, block cache reuse,
  API failure recovery and empty responses. The initial full E2E run passed
  24 of 25 tests. The previously existing Products keyboard-navigation test
  passed on isolated rerun. The final full E2E run passed all 25 tests.
  The production build and all paired benchmark
  repetitions passed. The existing Products stylesheet budget warning remains.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel Core
  i7-13650HX. AC power confirmed. Two Node processes and no Brave or TiWorker
  processes were observed before measurement. WMI CPU samples were 25%,
  18%, 25%, 12%, 8%. These desktop-browser lab results cover local API traffic
  under simulated network and CPU conditions. Mobile layout was checked in E2E.
  Mobile hardware timings, Lighthouse, heap memory, field metrics and concurrent
  backend load were outside this benchmark.

## Step 18 — Orders table page cache (`orders-page-cache`)

- **Measured commit:** `80e31925d5f7d41a429d96acc004ddecadbb28e9`.
- **Reference:** [Step 17 uncached table and AG Grid](../results/38-orders-grid-9bb83a6/summary.md).
- **Results:** [summary](../results/39-orders-page-cache-80e3192/summary.md),
  [raw paired repetitions](../results/39-orders-page-cache-80e3192/orders-grid/comparison.json),
  [bundle inventory](../results/39-orders-page-cache-80e3192/bundle.json).
- **Hypothesis:** Reusing successful Orders page responses in memory should
  remove HTTP revalidation and the associated network wait on return to a
  visited page. The default table should retain its small initial payload.
- **Change:** The route's component-scoped `OrdersFacade` retains at most
  three 50-record pages using a least-recently-used policy. Successful cache
  hits update recency and render immediately. Uncached pages use the same
  SQLite API, pending requests are cancelled when the component is destroyed,
  and failed responses can be retried. Leaving the view discards its cache.
  AG Grid keeps the three-block Infinite Row Model configuration from Step 17.
- **Protocol:** `pnpm measure --label orders-page-cache --orders-grid --compression br`.
  The Step 17 evaluator retains the same action and content-ready conditions,
  desktop Chromium context, CPU 4× and network profile (150 ms latency,
  204,800 B/s down, 84,375 B/s up). It additionally asserts one API request
  for initial and Next phases and zero for Previous in both modes. Fifteen
  pairs alternate variant order. The warm visit opens a new document in the
  same context, so HTTP cache is warm and both in-memory page caches start
  empty. All 15 pairs (180 phase samples) completed. The old table values
  are the historical Step 17 reference and the two new variants are paired
  in the same run.

### Ready-frame timings (median, ms)

| Visit and action | Table before cache (Step 17) | Cached table | AG Grid (current run) |
| --- | ---: | ---: | ---: |
| Cold initial | 1,580.80 | 1,558.80 | 2,860.10 |
| Cold Next | 207.00 | 206.30 | 245.90 |
| Cold Previous | 203.90 | 27.70 | 22.80 |
| Warm initial | 959.10 | 803.40 | 1,092.70 |
| Warm Next | 218.80 | 206.50 | 238.70 |
| Warm Previous | 211.70 | 26.50 | 24.90 |

### Return to an already visited page (median and observed range, ms)

| Visit | Table before cache | Cached table | AG Grid |
| --- | ---: | ---: | ---: |
| Cold | 203.90 (197.10–223.60) | 27.70 (25.80–36.80) | 22.80 (20.00–36.00) |
| Warm | 211.70 (198.60–243.50) | 26.50 (21.00–48.80) | 24.90 (20.00–44.20) |

The cached table reduced the median return interval by 86.4% in the cold
visit and 87.5% in the warm visit versus the historical table. Every return
in both cached views transferred zero bytes and issued zero API requests.
The original table issued one revalidation (HTTP 304, 300 estimated transfer
bytes) on each return. The cached table and AG Grid observed ranges overlap
for both return actions, so their small median differences cannot establish
consistent superiority in this scenario.

### Initial loading and rendering (median)

| Metric | Table before cache | Cached table | AG Grid |
| --- | ---: | ---: | ---: |
| Cold total transfer (bytes) | 98,473 | 99,189 | 302,643 |
| Warm total transfer (bytes) | 2,271 | 2,272 | 2,272 |
| Cold window blocking (ms) | 176 | 161 | 352 |
| Warm window blocking (ms) | 266 | 170 | 376 |
| DOM elements | 518 | 518 | 287 |
| Rendered order rows | 50 | 50 | 13 |

The cached table increased cold transfer by 716 bytes compared with the
historical reference. Both cold initial timing ranges overlap across the
old and new table runs. Warm initial timing decreased for both the table
and AG Grid relative to Step 17, so the change in warm startup cannot be
attributed to in-memory page caching. In the current paired run, both
cold and warm initial timing ranges are disjoint in favor of the table.
AG Grid continues to render fewer rows. Both views request one server
page for each initial and first Next phase, and the previous-page cache
benefit is now shared.

- **Verdict:** Keep the cached responsive table as the default. It removes
  the repeat request and reaches the same observed readiness range as
  AG Grid on return while retaining its lower opening cost. AG Grid remains
  available as an alternative view at `/orders/grid`.
- **Verification:** 18 unit tests, 6 HTTP tests and all 25 E2E tests passed.
  The new unit tests verify recency-based eviction, retry after failures,
  loading guards and cancellation. The mobile browser test checks both
  Previous and Next reuse earlier page data without new requests and
  preserves focus on Next. Production build and all paired benchmark
  repetitions passed. The existing Products stylesheet budget warning and
  test-only Zone.js warning remain.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel Core
  i7-13650HX. AC power confirmed. Two Node processes and no Brave or TiWorker
  processes were observed before measurement. WMI CPU samples were 17%,
  0%, 10%, 26%, 12%. The experiment uses one local desktop-browser machine
  with simulated CPU and network constraints. Mobile layout was verified
  through E2E tests. Physical mobile performance, heap memory, field metrics,
  Lighthouse and remote backend behavior are outside this benchmark.

## Step 19 — Orders virtual scrolling (`orders-virtualization`)

- **Measured commit:** `2d17c7ff221b37a0e4388ce3f46fc9fb8917df48`.
- **Reference:** [Step 18 cached table and AG Grid](../results/39-orders-page-cache-80e3192/summary.md).
- **Results:** [summary](../results/40-orders-virtualization-2d17c7f/summary.md),
  [raw paired repetitions](../results/40-orders-virtualization-2d17c7f/orders-grid/comparison.json),
  [bundle inventory](../results/40-orders-virtualization-2d17c7f/bundle.json).
- **Hypothesis:** Rendering only the visible order rows and a small buffer
  should reduce DOM work within each server page. Compare the resulting
  table with the existing AG Grid alternative under equivalent throttling.
- **Change:** The default view uses Angular CDK fixed-size virtual scrolling
  with stable order IDs, a two-to-three-row buffer, and the same three-page
  least-recently-used cache and 50-record API. A CSS size probe and resize
  observer synchronize the strategy with responsive row heights (including
  enlarged root text). The header stays outside the scrolling content and
  the ARIA table communicates the logical page row count and each rendered
  row's index, including its header. The scroll viewport is keyboard focusable
  and Previous/Next reset its position. Mobile continues to use labeled,
  two-column order cards. AG Grid retains the Step 17 configuration.
- **Protocol:** `pnpm measure --label orders-virtualization --orders-grid --compression br`.
  The existing paired benchmark uses 15 repetitions, alternating order,
  fresh desktop Chromium contexts and cold/warm visits. CPU throttling is
  4× and network throttling is 150 ms latency, 204,800 B/s down and 84,375 B/s
  up. Initial, Next and Previous retain their first-record and total
  readiness checks adapted to the virtual rows. A new scroll-last phase
  starts with a programmatic scroll to the bottom of page one after Previous.
  It waits for the correct last record's four fields to intersect the
  scroll viewport and records the next animation-frame callback. This is a
  local scroll-update measure with zero additional API requests. Its result
  is available for both current variants. The Step 18 benchmark did not
  include that phase. All 15 pairs (240 phase samples) completed.

### Ready-frame timings (median, ms)

| Visit and action | Cached table (Step 18) | CDK virtual table | AG Grid (current run) |
| --- | ---: | ---: | ---: |
| Cold initial | 1,558.80 | 1,642.50 | 2,899.60 |
| Cold Next | 206.30 | 207.10 | 253.50 |
| Cold Previous | 27.70 | 19.40 | 31.20 |
| Cold scroll-last | — | 14.80 | 34.20 |
| Warm initial | 803.40 | 1,025.50 | 1,336.00 |
| Warm Next | 206.50 | 211.40 | 256.10 |
| Warm Previous | 26.50 | 23.80 | 31.40 |
| Warm scroll-last | — | 16.10 | 39.50 |

### Initial rendering and transfer (median)

| Metric | Cached table (Step 18) | CDK virtual table | AG Grid |
| --- | ---: | ---: | ---: |
| DOM elements | 518 | 180 | 287 |
| Rendered order rows | 50 | 12 | 13 |
| Cold total transfer (bytes) | 99,189 | 106,583 | 302,749 |
| Warm total transfer (bytes) | 2,272 | 2,272 | 2,272 |
| Cold window blocking (ms) | 161 | 197 | 401 |
| Warm window blocking (ms) | 170 | 359 | 563 |

The CDK table reduces its initial DOM size by 65.3% and rendered rows by 76%.
After scrolling to the last row it renders 11 rows and has 171 DOM elements,
compared with 13 rows and 287 DOM elements for AG Grid. Every Previous and
scroll-last phase in both modes had zero API requests and zero transfer bytes.

### Current paired timing ranges (min–max, ms)

| Visit and action | CDK virtual table | AG Grid |
| --- | ---: | ---: |
| Cold initial | 1,622.70–1,765.60 | 2,824.80–3,002.70 |
| Cold Next | 192.60–213.70 | 231.70–294.10 |
| Cold Previous | 13.90–24.60 | 24.30–57.80 |
| Cold scroll-last | 12.30–69.40 | 26.70–64.30 |
| Warm initial | 937.50–1,245.80 | 1,247.30–1,669.90 |
| Warm Next | 195.60–237.80 | 241.30–333.90 |
| Warm Previous | 14.80–31.40 | 25.70–52.30 |
| Warm scroll-last | 11.80–34.40 | 28.90–72.90 |

The scroll-last and Previous medians favor the CDK table, with overlapping
observed ranges. The cold and warm initial and Next ranges are disjoint in
favor of the table in the current paired run. Compared with the historical
cached table, cold transfer increases by 7,394 bytes due to the extra code
needed to load and render the virtual viewport. Cold initial readiness rises
from 1,558.80 to 1,642.50 ms and warm initial readiness rises from 803.40 to
1,025.50 ms. The AG Grid warm initial median also rises from 1,092.70 ms in
Step 18 to 1,336.00 ms in this run. Background activity differed between the
runs, so the historical latency and blocking changes cannot be attributed
solely to virtual scrolling.

- **Verdict:** Retain the requested virtualized default with its substantially
  smaller DOM and the lower initial loading cost observed against AG Grid.
  With pages of only 50 rows, virtualization adds a cold-start delivery cost
  compared with the historical cached table. The timing gains in the
  scroll-last scenario are specific to programmatic jumps within a loaded
  page. Sustained scroll smoothness and frame throughput were not measured.
- **Verification:** 18 unit tests, 6 HTTP tests, 26 E2E tests, spec TypeScript
  check and the production build passed. Mobile tests verify both a final
  record reached by keyboard and pagination reset/recall, 200% root text,
  logical ARIA row count/index and no extra network requests for cached
  pages. Desktop tests verify column alignment and reaching the last order
  of each view without a new API request. The initial focused desktop test
  timed out because the AG Grid viewport selector was scoped to the wrong
  element. It passed after correcting the selector, followed by the full
  suite. The historical HTTP-cache and interaction benchmark readiness
  selectors were adapted to the logical row count and first visible order.
  Their complete measurement suites were outside this experiment. Existing
  Products stylesheet budget and test-only Zone.js warnings remain.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel Core
  i7-13650HX. AC power confirmed. Nineteen Brave and two Node processes were
  observed before the benchmark, with no TiWorker observed. WMI CPU samples
  were 3%, 8%, 11%, 16%, 21%. Alternating variant order helps limit ordering
  bias. Background activity and the single-machine desktop context limit
  comparison with Step 18. Mobile hardware measurements, manual screen
  reader verification, field metrics, heap memory, Lighthouse and concurrent
  backend behavior are outside this run.

### Step 19 repeat with Brave closed

The initial loading cost was checked again using fresh production builds
of the exact Step 18 and Step 19 measured commits. The experiments ran
sequentially in a detached worktree with its own lockfile-pinned offline pnpm
installation, leaving `optimized` checked out in the primary workspace.
The archived result directories were assigned the next repository indices
on import, with the original measurements and environment SHA preserved.
No application or evaluator code was modified for the repeat.

| Revision | Command | Results |
| --- | --- | --- |
| `80e31925d5f7d41a429d96acc004ddecadbb28e9` | `pnpm measure --label orders-page-cache-repeat --orders-grid --compression br` | [Step 18 repeat](../results/41-orders-page-cache-repeat-80e3192/summary.md) · [raw repetitions](../results/41-orders-page-cache-repeat-80e3192/orders-grid/comparison.json) |
| `2d17c7ff221b37a0e4388ce3f46fc9fb8917df48` | `pnpm measure --label orders-virtualization-repeat --orders-grid --compression br` | [Step 19 repeat](../results/42-orders-virtualization-repeat-2d17c7f/summary.md) · [raw repetitions](../results/42-orders-virtualization-repeat-2d17c7f/orders-grid/comparison.json) |

Both runs use 15 alternating table/AG Grid pairs, fresh desktop contexts,
Node 24.20.0, Chromium 151.0.7922.34, CPU throttling 4×, 150 ms latency,
204,800 B/s download, 84,375 B/s upload, Brotli 11 static assets and Brotli
6 API responses. The initial-ready condition checks the expected first
record and total, followed by the next animation-frame callback. Both
production builds and benchmark suites passed. All 15 pairs of each run
completed (180 phase samples at Step 18 and 240 at Step 19). The shared
initial, Next and Previous phases are comparable, with an additional
scroll-last phase in the Step 19 protocol. The latter also takes place
before opening the second (warm) document.

#### Initial-ready timing (median, p75, min–max, ms)

| View and cache state | Step 18 repeat | Step 19 repeat | Median change |
| --- | ---: | ---: | ---: |
| Table cold | 1,584.40 / 1,594.00 / 1,537.40–1,723.30 | 1,643.60 / 1,655.60 / 1,632.00–1,670.00 | +59.20 (+3.74%) |
| Table warm | 940.70 / 980.30 / 852.20–1,334.80 | 1,141.20 / 1,150.70 / 970.10–1,198.30 | +200.50 (+21.31%) |
| AG Grid cold | 2,874.50 / 2,893.50 / 2,858.10–3,435.90 | 2,886.50 / 2,892.40 / 2,852.40–3,228.50 | +12.00 (+0.42%) |
| AG Grid warm | 1,597.20 / 1,642.10 / 1,486.60–2,084.30 | 1,586.50 / 1,635.50 / 1,485.30–1,664.10 | −10.70 (−0.67%) |

Both table initial-ready medians increased again, and the cold Step 18
p75 is below the Step 19 minimum. The full observed ranges overlap. The
median AG Grid initial timings varied by less than 1%, even though the
absolute warm timings differ from the original Step 18 and Step 19 runs.
This control supports a table-specific opening cost in the repeated
experiment. Revisions were measured in sequential batches and were not
randomly interleaved, so the exact delta remains subject to background
activity and order effects.

#### Table loading, rendering and interactions (median)

| Metric | Step 18 cached table | Step 19 CDK table |
| --- | ---: | ---: |
| Cold total transfer (bytes) | 99,189 | 106,583 |
| Warm total transfer (bytes) | 2,272 | 2,272 |
| JS/CSS decoded (bytes, either visit) | 330,034 | 358,318 |
| Cold window blocking (ms) | 173 | 186 |
| Warm window blocking (ms) | 281 | 411 |
| DOM elements | 518 | 180 |
| Rendered order rows | 50 | 12 |
| Cold Previous (ms) | 29.10 | 20.00 |
| Warm Previous (ms) | 53.00 | 27.90 |
| Cold scroll-last (ms) | — | 20.90 |
| Warm scroll-last (ms) | — | 21.50 |

The CDK table repeatedly transfers 7,394 additional cold bytes (+7.45%)
and decodes 28,284 additional JS/CSS bytes (+8.57%). Cold and warm
visits benefit from the same API data size and count as before. The
additional CDK chunk is visible in the cold Resource Timing entries.
The timings below are derived from the first `/api/v1/orders` entry and
ready-frame timestamp in each raw visit, with medians computed separately.

| Timing (ms from navigation, except response-to-ready) | Step 18 | Step 19 |
| --- | ---: | ---: |
| Cold API start | 1,338.00 | 1,385.10 |
| Cold API response end | 1,516.40 | 1,564.50 |
| Cold API response end to ready | 66.20 | 79.60 |
| Warm API start | 658.10 | 817.50 |
| Warm API response end | 839.30 | 999.80 |
| Warm API response end to ready | 115.50 | 134.20 |

The larger median delay precedes the API response, consistent with work
or scheduling prior to requesting order data. These timings do not
quantify how much time is spent specifically parsing CDK, executing Angular
or rendering. A CPU trace would be required for that attribution. In the
same Step 19 repeat, AG Grid's cold and warm scroll-last medians were 60.30
and 57.10 ms compared with 20.90 and 21.50 ms for CDK. Both variants made
zero API requests or transfers on Previous and scroll-last. The CDK
view retains its smaller DOM and lower repeat navigation latency, with a
measurable startup trade-off against the pre-virtualization cached table.

**Environment and limitations.** Brave was absent in process checks before
both runs and after completion. AC power was confirmed before setup. Twelve
Node processes were listed before Step 18, and 16 before Step 19. WMI CPU
samples before the respective runs were 48%, 56%, 54%, 29%, 42% and 16%,
26%, 7%, 6%, 5%; the earlier worktree dependency installation had just
finished. Background activity was therefore still variable. Measurements
are local lab timings for the specified 50-record page under CPU/network
emulation. Field Core Web Vitals and physical mobile performance were
outside the repeat. The original measurements remain in the repository.

## Step 20 — Cached default Orders table and optional virtual views (`orders-views`)

- **Measured commit:** `42d30a6193d262cd796032d593f1f87c0f509f96`.
- **Decision reference:** [Step 18 repeat](../results/41-orders-page-cache-repeat-80e3192/summary.md)
  and [Step 19 repeat](../results/42-orders-virtualization-repeat-2d17c7f/summary.md).
- **Results:** [summary](../results/43-orders-views-42d30a6/summary.md),
  [raw repetitions](../results/43-orders-views-42d30a6/orders-grid/comparison.json),
  [bundle inventory](../results/43-orders-views-42d30a6/bundle.json).
- **Change:** Restore the responsive native table at `/orders`, backed by
  the same component-scoped three-page LRU `OrdersFacade`. Preserve the CDK
  implementation at the lazy `/orders/virtual` route and the AG Grid
  Community Infinite Row Model implementation at `/orders/grid`.
  Each view has accessible links to all three routes with an exact active
  page indicator. The native table and CDK share the same facade class
  with separate instances per mounted view. All three use 50 server
  records per page, the same Previous/Next controls and a bounded cache.
  Common navigation and stylesheet rules are shared.
- **Protocol:** `pnpm measure --label orders-views --orders-grid --compression br`.
  Fifteen repetitions include all three modes, alternating their order
  across the six permutations. Each mode occupies each of the three run
  positions five times. Fresh desktop Chromium contexts provide cold and
  warm visits, CPU throttling is 4× and network throttling is 150 ms
  latency, 204,800 B/s down and 84,375 B/s up. Static assets use Brotli 11
  and API responses use Brotli 6. The initial, Next and Previous phases
  retain the expected-first-record and total checks. The two virtual views
  additionally run scroll-last as in Step 19. The native table renders the
  whole page and has no corresponding scroll-last phase. All 15 repetitions
  completed (330 valid phase samples).

### Ready-frame timings (median, ms)

| Visit and action | Cached table | CDK virtual table | AG Grid |
| --- | ---: | ---: | ---: |
| Cold initial | 1,578.70 | 1,625.10 | 2,882.20 |
| Cold Next | 207.40 | 200.40 | 264.30 |
| Cold Previous | 28.10 | 18.00 | 29.20 |
| Cold scroll-last | — | 17.70 | 34.40 |
| Warm initial | 886.80 | 943.40 | 1,433.10 |
| Warm Next | 220.30 | 213.40 | 237.60 |
| Warm Previous | 41.20 | 20.80 | 23.40 |
| Warm scroll-last | — | 19.40 | 40.80 |

### Initial rendering and transfer (median)

| Metric | Cached table | CDK virtual table | AG Grid |
| --- | ---: | ---: | ---: |
| Cold total transfer (bytes) | 100,756 | 108,619 | 303,640 |
| Warm total transfer (bytes) | 2,271 | 2,271 | 2,271 |
| DOM elements | 523 | 185 | 291 |
| Rendered order rows | 50 | 12 | 13 |
| Cold window blocking (ms) | 166 | 166 | 382 |
| Warm window blocking (ms) | 256 | 290 | 524 |

The native table transferred 7,863 fewer bytes than the CDK view on cold
initial loading. Its cold and warm ready-frame medians are lower by
46.40 ms and 56.60 ms respectively, with overlapping observed ranges.
CDK renders fewer rows and has a lower median return interval than both
alternatives in this run. Every Previous and scroll-last phase transfers
zero bytes and makes zero API requests. The CDK cold scroll-last range
(11.60–24.60 ms) is below that of AG Grid (25.70–68.40 ms). Warm
scroll-last ranges overlap (11.70–25.40 ms and 25.10–64.40 ms).

Bundle isolation was checked across all cold initial resource lists.
The default view fetched neither the CDK route (`chunk-BtgPmzvS.js`),
its scrolling dependency (`chunk-BLWi6MYk.js`), nor the AG Grid route
(`chunk-CZSdNBcx.js`). These assets are present in the production bundle
and fetched by their respective optional views. The default table keeps
its native row structure and does not pay their delivery cost.

- **Verdict:** The decision in Step 19 to make CDK the default is superseded
  by the repeated opening-cost measurements and the user's selection of
  the cached native table. Both virtual alternatives remain accessible
  for comparison using the same API and data. Current measurements confirm
  the default is the smallest initial download, and CDK limits DOM size.
- **Verification:** 18 unit tests, 6 HTTP tests, 28 E2E tests, spec TypeScript
  check and the production build passed. The mobile cached-table regression
  asserts 50 rows, narrow-screen layout, previous/next cache reuse and
  absence of mounted CDK or AG Grid. The dedicated CDK tests retain row
  recycling, scroll reset, enlarged text and keyboard checks. A route
  navigation test verifies selection and the unique active view indicator
  across all three views. The general HTTP-cache and interactions benchmark
  selectors were restored to the native table. Their full measurements
  were outside this step. The summary generator reproduces the Step 18
  and Step 19 summaries unchanged. The existing Products stylesheet budget
  and test-only Zone.js warnings remain.
- **Environment:** Node 24.20.0, Chromium 151.0.7922.34, Windows, Intel Core
  i7-13650HX. AC power confirmed. Seven Node processes and no Brave or
  TiWorker were observed before measurement. WMI CPU samples were 5%, 5%,
  10%, 12%, 1%. The results describe local desktop-browser timings under
  CPU/network emulation and a single 50-record page. Mobile layout was
  tested using browser emulation. Field metrics, physical mobile timings,
  sustained scroll smoothness, heap memory and remote backend behavior are
  outside this experiment.

## Follow-up — zoneless change detection

Zoneless change detection is active at Reference point 3. To isolate its effect,
compare two equivalent code states that differ only in the change detection
configuration and the Zone.js runtime polyfill. Use the same
fixtures, browser, throttling, and scenarios for both runs. Keep Reference
point 2 as the cumulative comparison.

Verify that catalog loading, filtering, virtual-scroll recycling and keyboard
focus, order pagination, and Dashboard loading states still update correctly.
Compare initial JavaScript bytes, Lighthouse LCP and TBT, and Playwright's
interaction processing, presentation delay, ready-frame time, and blocking.

## Follow-up — HTTP API and browser network throttling

Establish a separate reference with a controlled HTTP API, the same seeded
dataset, and a fixed browser network profile. Record API response latency and
payload alongside browser rendering and interaction metrics. Capture CPU and
network settings with each run. Keep the fixture reference for comparisons
that isolate front-end work.

## Post-measurement review fixes

- **What changed:** Constrained virtual-scroll rows and cards to the available
  width, with a compact narrow-screen layout; added Tab and Shift+Tab movement
  across rendered-range boundaries; reset the viewport to the top when search
  or category changes; and strengthened e2e checks for decoded image identity,
  recycled-row priority, filtered position, and narrow-screen button bounds.
  This follow-up also skips disabled product buttons when moving focus across
  the virtual range based on the next enabled row, and recalculates the shared
  CDK/CSS row size when root font size changes at runtime. Tests cover disabled
  rows at either rendered boundary, live 200% text scaling, 1x/2x WebP, decoded
  JPEG fallback, and recycled-image loading priority.
- **Benchmark clarification:** Renamed “Action to ready frame” to “Benchmark
  target to ready frame” in summaries regenerated from stored samples. The
  timestamp is captured inside the next animation-frame callback after the
  readiness selector matches, before the browser paints that frame. For
  search/category, readiness is the product-count text; it does not prove that
  visible result rows match the filter. No benchmark scenario, readiness
  condition, or measurement was changed or rerun here.
- **Validation:** `pnpm test --watch=false`, `pnpm e2e`, and `pnpm build:prod`
  pass. The fixes were measured cumulatively at Reference point 2. The recorded
  Step 1 and Step 2 results describe their original measured code commits.

## Changes after the recorded runs

- **Orders (`e3e246e`):** The route now requests 50 orders at a time. The
  `orders-first-page` benchmark waits for the first page, while the archived
  `orders` scenario waited for the full table. Report them as separate
  scenarios with different readiness conditions.
- **Products (`f7e796a`):** The route starts with a 50-product preview and loads
  the full catalog when needed. Reference point 2 measures this loading path.
- **Dashboard:** The lightweight dashboard was a shell control. The 42 DOM
  elements in the virtualization run describe that control page.

## Reference point 2

Both runs measured `5189b65ca7b58cab9a97cb7d7f21c9cd44b58f88`. Use `reference-2` as the common reference
for future optimization steps and retain `reference-2-repeat` as a
repeatability check. Steps 3–6 are measured. Step 6 uses a dedicated paired
baseline for the changed search readiness rule.

### Commits included since virtualization

- `4759061` — Archived the virtualization measurement.
- `9af92b4` — Fixed product row sizing, keyboard focus, and image review findings.
- `866b603` — Improved accessible row sizing, focus, and image checks.
- `aca5a43` — Fixed virtual-scroll keyboard behavior and row sizing.
- `0d02b3b` — Adjusted row sizing when the root font size changes.
- `bd2fcbd` — Added catalog search and error-handling tests.
- `e3e246e` — Changed Orders to load 50 rows per request and updated benchmark readiness.
- `f7e796a` — Changed Products to start with a 50-product preview and load the full catalog on demand.
- `dd27aea` — Added fixture-derived Dashboard content.
- `b80c83f` — Improved accessibility and responsive layouts across the app, Products, and Orders.
- `6b8e110` — Updated the responsive sidebar and its accessible expansion control.
- `5189b65` — Replaced assumed order statuses and delivered revenue with fixture-derived total and average order value.

These are cumulative measurements. The effects of individual commits require
isolated runs. The cause of the earlier LCP increase after virtualization
remains unverified.

### Sources and comparability

Each cell is the median (observed min–max), transcribed from the committed
summaries. Lighthouse timings are in milliseconds, byte weight is in bytes,
DOM size is an element count, and CLS is unitless. The sources are
[idle baseline](../results/04-baseline-rebench-idle-4c9c7bc/summary.md),
[virtualization](../results/06-virtualization-99a0f8d/summary.md),
[reference-2](../results/07-reference-2-5189b65/summary.md), and
[reference-2-repeat](../results/08-reference-2-repeat-5189b65/summary.md).
The idle rebench provides the historical reference with the visible-image
readiness adjustment.

- **NOT COMPARABLE · Dashboard Lighthouse.** The current page requests and renders
  catalog and order metrics. The historical route rendered a shell control.
- **NOT COMPARABLE · Products Lighthouse.** The current cold load fetches a
  50-product preview. The historical cold load fetched the full catalog.
- **NOT COMPARABLE · Historical Playwright comparisons.** Every current scenario
  opens the preview and explicitly loads the full catalog before timing. The
  historical scenarios started with the full catalog already requested. Search,
  three-key search, category, and navigation retain their action endpoints; their
  pre-action preparation differs. The current Orders scenario also waits for
  50 rows instead of the full table. Its historical columns show `orders`.
- **Analytics Lighthouse.** The route and its data flow are comparable as an
  aggregate snapshot. Shared code and shell rendering changed between revisions.

### Lighthouse

| Scenario | Metric | Idle baseline | Virtualization | Reference 2 | Repeat |
| --- | --- | ---: | ---: | ---: | ---: |
| dashboard | Lighthouse performance (0-100) | 90.00 (90.00–90.00) | 87.00 (87.00–87.00) | 84.00 (84.00–84.00) | 84.00 (84.00–84.00) |
| dashboard | first-contentful-paint | 2852.57 (2851.97–2853.06) | 3152.11 (3152.03–3153.20) | 3152.87 (3152.31–3162.14) | 3152.17 (3151.96–3152.97) |
| dashboard | largest-contentful-paint | 3002.57 (3001.97–3003.06) | 3152.11 (3152.03–3153.20) | 3561.47 (3558.33–3578.20) | 3560.44 (3557.26–3564.13) |
| dashboard | speed-index | 2852.57 (2851.97–2853.06) | 3152.11 (3152.03–3153.20) | 3152.87 (3152.31–3162.14) | 3152.17 (3151.96–3152.97) |
| dashboard | total-blocking-time | 22.50 (22.50–26.50) | 53.00 (46.00–60.00) | 57.00 (54.00–60.00) | 56.00 (54.00–61.00) |
| dashboard | cumulative-layout-shift | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| dashboard | total-byte-weight | 385708.00 (385708.00–385708.00) | 435724.00 (435724.00–435724.00) | 460117.00 (460117.00–460117.00) | 460117.00 (460117.00–460117.00) |
| dashboard | dom-size | 42.00 (42.00–42.00) | 42.00 (42.00–42.00) | 68.00 (68.00–68.00) | 68.00 (68.00–68.00) |
| dashboard | mainthread-work-breakdown | 365.97 (350.40–369.80) | 366.94 (354.38–378.25) | 364.69 (362.12–366.57) | 360.15 (358.93–372.64) |
| dashboard | interactive | 3055.23 (3054.67–3059.22) | 3255.08 (3249.05–3262.11) | 3561.47 (3558.33–3578.20) | 3560.44 (3557.26–3564.13) |
| products | Lighthouse performance (0-100) | 60.00 (59.00–61.00) | 68.00 (68.00–68.00) | 83.00 (82.00–83.00) | 83.00 (83.00–83.00) |
| products | first-contentful-paint | 2852.73 (2852.33–2853.57) | 3152.07 (3151.94–3297.09) | 3152.42 (3151.95–3283.73) | 3152.13 (3151.74–3152.65) |
| products | largest-contentful-paint | 23327.31 (23324.28–23333.76) | 9449.01 (9445.85–9449.99) | 3726.83 (3723.20–3739.63) | 3726.73 (3722.61–3730.97) |
| products | speed-index | 3369.85 (3336.07–3448.25) | 3152.07 (3151.94–3297.09) | 3152.42 (3151.95–3283.73) | 3152.13 (3151.74–3152.65) |
| products | total-blocking-time | 392.00 (380.00–428.50) | 96.00 (93.00–97.00) | 73.00 (70.00–86.00) | 73.00 (70.00–77.00) |
| products | cumulative-layout-shift | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| products | total-byte-weight | 12966564.00 (12966564.00–12966564.00) | 1660775.00 (1660775.00–1660775.00) | 485814.00 (485814.00–485814.00) | 485814.00 (485814.00–485814.00) |
| products | dom-size | 75054.00 (75054.00–75054.00) | 147.00 (147.00–147.00) | 152.00 (152.00–152.00) | 152.00 (152.00–152.00) |
| products | mainthread-work-breakdown | 2779.29 (2761.90–3059.00) | 571.32 (561.96–586.47) | 495.51 (485.86–518.24) | 497.81 (483.29–526.81) |
| products | interactive | 24955.18 (24952.40–24961.26) | 9449.01 (9445.85–9449.99) | 3726.83 (3723.20–3739.63) | 3726.73 (3722.61–3730.97) |
| analytics | Lighthouse performance (0-100) | 70.00 (70.00–70.00) | 69.00 (68.00–69.00) | 69.00 (69.00–69.00) | 69.00 (68.00–69.00) |
| analytics | first-contentful-paint | 2852.47 (2851.89–2853.02) | 3152.01 (3151.59–3152.64) | 3152.23 (3151.63–3152.72) | 3152.70 (3151.77–3153.73) |
| analytics | largest-contentful-paint | 9265.11 (9260.71–9268.80) | 9411.43 (9409.22–9418.67) | 9560.77 (9558.70–9565.44) | 9561.05 (9557.77–9570.59) |
| analytics | speed-index | 2852.47 (2851.89–2853.02) | 3152.01 (3151.59–3152.64) | 3152.23 (3151.63–3152.72) | 3152.70 (3151.77–3153.73) |
| analytics | total-blocking-time | 62.00 (57.00–65.00) | 59.00 (56.00–66.00) | 57.00 (55.00–63.00) | 57.00 (55.00–65.00) |
| analytics | cumulative-layout-shift | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| analytics | total-byte-weight | 1640573.00 (1640573.00–1640573.00) | 1690589.00 (1690589.00–1690589.00) | 1714480.00 (1714480.00–1714480.00) | 1714480.00 (1714480.00–1714480.00) |
| analytics | dom-size | 41.00 (41.00–41.00) | 41.00 (41.00–41.00) | 38.00 (38.00–38.00) | 38.00 (38.00–38.00) |
| analytics | mainthread-work-breakdown | 430.65 (425.26–440.75) | 427.00 (422.46–436.88) | 394.60 (385.61–398.97) | 396.56 (382.42–402.70) |
| analytics | interactive | 9265.11 (9260.71–9268.80) | 9411.43 (9409.22–9418.67) | 9560.77 (9558.70–9565.44) | 9561.05 (9557.77–9570.59) |

### Playwright interactions

| Scenario | Metric | Idle baseline | Virtualization | Reference 2 | Repeat |
| --- | --- | ---: | ---: | ---: | ---: |
| search | Benchmark target to ready frame (ms) | 985.40 (699.10–1747.70) | 34.00 (28.10–39.80) | 35.30 (29.10–38.90) | 35.20 (29.90–42.10) |
| search | Slowest observed interaction (ms) | 944.00 (688.00–1720.00) | 32.00 (32.00–40.00) | 40.00 (32.00–40.00) | 40.00 (32.00–40.00) |
| search | Action-window blocking (ms) | 853.00 (596.00–1624.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | Long task count | 2.00 (2.00–2.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | Benchmark target to ready frame (ms) | 190.70 (174.70–299.50) | 138.40 (131.60–143.70) | 137.20 (131.30–144.80) | 138.70 (128.90–148.10) |
| search-three-keys | Slowest observed interaction (ms) | 48.00 (40.00–64.00) | 16.00 (16.00–16.00) | 16.00 (16.00–24.00) | 16.00 (16.00–24.00) |
| search-three-keys | Action-window blocking (ms) | 0.00 (0.00–65.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | Long task count | 0.00 (0.00–1.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| category | Benchmark target to ready frame (ms) | 532.20 (441.50–648.60) | 29.70 (24.20–34.40) | 25.90 (24.30–30.80) | 26.60 (24.60–30.60) |
| category | Slowest observed interaction (ms) | 528.00 (448.00–616.00) | 32.00 (24.00–32.00) | 32.00 (24.00–40.00) | 32.00 (24.00–40.00) |
| category | Action-window blocking (ms) | 426.00 (339.00–527.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| category | Long task count | 2.00 (2.00–2.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | Benchmark target to ready frame (ms) | 330.90 (292.40–438.40) | 41.70 (39.30–89.90) | 38.10 (36.20–39.20) | 38.90 (37.00–43.70) |
| navigation | Slowest observed interaction (ms) | 336.00 (296.00–448.00) | 48.00 (40.00–96.00) | 48.00 (48.00–48.00) | 48.00 (48.00–56.00) |
| navigation | Action-window blocking (ms) | 261.00 (217.00–337.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | Long task count | 1.00 (1.00–1.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | Benchmark target to ready frame (ms) | 4333.60 (2824.90–5451.80) | 2767.50 (2532.30–3060.60) | 84.50 (80.70–93.60) | 86.50 (82.90–90.70) |
| orders-first-page | Slowest observed interaction (ms) | 408.00 (264.00–608.00) | 56.00 (48.00–56.00) | 56.00 (48.00–56.00) | 56.00 (48.00–56.00) |
| orders-first-page | Action-window blocking (ms) | 4085.00 (2655.00–4884.00) | 2467.00 (2365.00–2661.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | Long task count | 4.00 (4.00–5.00) | 3.00 (2.00–3.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

### Initial bundle

| Chunk | Raw bytes | Transfer proxy (gzip, bytes) |
| --- | ---: | ---: |
| chunk-2VMXMS7J.js | 661 | 370 |
| main-QIFVSPOQ.js | 416024 | 123026 |
| polyfills-7R4CRVNH.js | 34585 | 12463 |
| styles-N6NY6IZS.css | 3516 | 1331 |
| **Total** | 454786 | 137190 |

Transfer is represented by gzip level-9 bytes, calculated from the initial
JS/CSS linked by the built index. The [first bundle file](../results/07-reference-2-5189b65/bundle.json)
and [repeat bundle file](../results/08-reference-2-repeat-5189b65/bundle.json)
have identical chunk hashes and sizes. Actual network transfer depends on server encoding.

### Environment and repeatability

- Windows `win32 10.0.26300 x64`, 13th Gen Intel(R) Core(TM) i7-13650HX, 20 logical CPUs (20 available), Node `v24.20.0`, Chromium `151.0.7922.34`.
- The first run started at `2026-12-04T10:11:20.371Z` and the repeat at `2026-12-04T10:15:58.891Z`.
- Before each run the computer was on AC power, browsers were closed, and no
  build or active Windows Update worker was found. The five one-second Windows
  CPU samples were 0.00–14.47% before the first run (median 1.93%, one 14.47%
  sample) and 0.00–5.26% before the repeat (median 2.29%).
- Each run completed all 7 Lighthouse acquisitions per route and all 15
  Playwright repetitions per scenario. Playwright used 4× CDP CPU throttling
  over loopback. The archived Lighthouse results record these settings.

```json
{
  "lighthouseVersion": "12.8.2",
  "formFactor": "mobile",
  "screenEmulation": {
    "mobile": true,
    "width": 412,
    "height": 823,
    "deviceScaleFactor": 1.75,
    "disabled": false
  },
  "throttlingMethod": "simulate",
  "throttling": {
    "rttMs": 150,
    "throughputKbps": 1638.4,
    "requestLatencyMs": 562.5,
    "downloadThroughputKbps": 1474.5600000000002,
    "uploadThroughputKbps": 675,
    "cpuSlowdownMultiplier": 4
  },
  "disableStorageReset": false
}
```

All ranges overlap between the two runs for the metrics above. The following
Dashboard medians fall outside the other run's range in one direction, even
though the ranges overlap.

- dashboard `first-contentful-paint` (ms): 3152.87 (3152.31–3162.14) vs 3152.17 (3151.96–3152.97).
- dashboard `speed-index` (ms): 3152.87 (3152.31–3162.14) vs 3152.17 (3151.96–3152.97).
- dashboard `mainthread-work-breakdown` (ms): 364.69 (362.12–366.57) vs 360.15 (358.93–372.64).

Both runs are retained. The differences are consistent with run-to-run
variation on the same build. The samples do not establish a specific cause
or an isolated outlier.

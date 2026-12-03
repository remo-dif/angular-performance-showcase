# Optimization log

Measurements are from committed result folders only. Ranges are min–max across
the recorded repetitions; a change is clear only when the before and after
ranges do not overlap. Lighthouse uses near-deterministic simulated metrics
under comparable conditions. This is a lab comparison, not field INP.

## Dashboard measurement boundary

The earlier Dashboard Lighthouse runs measured a lightweight shell control.
The new Dashboard fetches a generated summary with catalog and order totals,
top categories by product count, synthetic order statuses, and revenue for
delivered orders. The page now has a different request and render path, so its
Lighthouse results need a new baseline. No performance measurement has been
recorded for the new Dashboard.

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

- **What changed:** Pending.
- **Expected metrics:** Search and category processing time and long-task
  blocking.
- **Measured before/after:** Pending.
- **Verdict:** Pending.
- **Surprises:** Pending.

## Step 4 — track by ID (`track-by-id`)

- **What changed:** Pending.
- **Expected metrics:** Search and category processing and presentation time
  when the visible rows change identity.
- **Measured before/after:** Pending.
- **Verdict:** Pending.
- **Surprises:** Pending.

## Step 5 — OnPush (`onpush`)

- **What changed:** Pending.
- **Expected metrics:** Processing time and action-window blocking.
- **Measured before/after:** Pending.
- **Verdict:** Pending.
- **Surprises:** Pending.

## Step 6 — search debounce (`debounce`)

- **What changed:** Pending.
- **Expected metrics:** Three-key processing and blocking; debounce may add
  time to final readiness. The single-key ready-frame may get longer because of
  the debounce delay; this is not tuned away.
- **Measured before/after:** Pending.
- **Verdict:** Pending.
- **Surprises:** Pending.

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
  pass. These fixes have not been performance-measured. Previously recorded
  Step 1 and Step 2 results describe their original measured code commits only;
  do not treat them as measurements of the review-fixed worktree.

## Changes after the recorded runs

- **Orders (`e3e246e`):** The route now requests 50 orders at a time. The
  `orders-first-page` benchmark waits for the first page, while the archived
  `orders` scenario waited for the full table. Report them as separate
  scenarios with different readiness conditions.
- **Products (`f7e796a`):** The route starts with a 50-product preview and loads
  the full catalog when needed. A new measurement is needed for this loading
  path.
- **Dashboard:** The lightweight dashboard was a shell control. The 42 DOM
  elements in the virtualization run describe that control page.

# Optimization log

Measurements are from committed result folders only. Ranges are min–max across
the recorded repetitions; a change is clear only when the before and after
ranges do not overlap. Lighthouse uses near-deterministic simulated metrics
under comparable conditions. This is a lab comparison, not field INP.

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
  unchanged. Image code has not been measured.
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

- **What changed:** Pending.
- **Expected metrics:** Products DOM count, main-thread work, Lighthouse TBT,
  search and category presentation delay.
- **Measured before/after:** Pending.
- **Verdict:** Pending.
- **Surprises:** Pending.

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

# Measurement summary

- gitSha: 71b3e4d8c4cae21e5c1931720c28841b121f7262
- date: 2026-12-04T11:30:17.575Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4

Lighthouse timing audits are in milliseconds. Total byte weight is in bytes, DOM size is an element count, and CLS is unitless.
Simulated Lighthouse throttling is near-deterministic under comparable conditions.
p75 uses nearest rank. Event rows use the largest observed value per event name and metric in each repetition. Missing entries do not count as zero.

Benchmark target-to-frame timing ends at the timestamp captured inside the next animation-frame callback after the readiness selector matches. This callback timestamp is recorded before the browser paints that frame. For search and category, readiness validates the product-count text, not visible product-row identity.

## Interaction comparison

Each repetition contributes the maximum observed duration among entries with a nonzero interactionId. This lab metric is not field INP.

| Scenario | Largest Event Timing duration (ms), median (min–max) | Action-window blocking (ms), median (min–max) | Long-task count, median (min–max) |
| --- | ---: | ---: | ---: |
| category | 32.00 (24.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 16.00 (16.00–16.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 24.00 (16.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–56.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 24.00 | 24.00 | 16.00 | 32.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 56.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3046.53 | 3047.66 | 3045.30 | 3047.84 |
| analytics | largest-contentful-paint | 7 | 9420.80 | 9422.66 | 9417.94 | 9431.84 |
| analytics | speed-index | 7 | 3046.53 | 3047.66 | 3045.30 | 3047.84 |
| analytics | total-blocking-time | 7 | 17.50 | 19.00 | 17.00 | 20.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1635080.00 | 1635080.00 | 1635080.00 | 1635080.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 431.62 | 453.14 | 396.64 | 457.77 |
| analytics | interactive | 7 | 9420.80 | 9422.66 | 9417.94 | 9431.84 |
| dashboard | Lighthouse performance (0-100) | 7 | 89.00 | 89.00 | 89.00 | 89.00 |
| dashboard | first-contentful-paint | 7 | 2852.27 | 2852.93 | 2852.03 | 2853.66 |
| dashboard | largest-contentful-paint | 7 | 3107.49 | 3109.37 | 3104.40 | 3111.39 |
| dashboard | speed-index | 7 | 2852.27 | 2852.93 | 2852.03 | 2853.66 |
| dashboard | total-blocking-time | 7 | 54.00 | 56.00 | 51.00 | 57.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 376486.00 | 376486.00 | 376486.00 | 376486.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 358.07 | 358.72 | 350.78 | 359.64 |
| dashboard | interactive | 7 | 3107.49 | 3109.37 | 3104.40 | 3111.39 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 83.00 | 83.00 |
| products | first-contentful-paint | 7 | 3122.06 | 3123.30 | 3118.39 | 3130.44 |
| products | largest-contentful-paint | 7 | 3713.67 | 3715.06 | 3708.37 | 3743.23 |
| products | speed-index | 7 | 3122.06 | 3123.30 | 3118.39 | 3130.44 |
| products | total-blocking-time | 7 | 24.50 | 26.50 | 20.50 | 42.50 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 483414.00 | 483414.00 | 483414.00 | 483414.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 530.90 | 542.04 | 527.00 | 623.22 |
| products | interactive | 7 | 3715.87 | 3717.21 | 3710.72 | 3746.78 |
| category | Benchmark target to ready frame (ms) | 15 | 31.00 | 32.70 | 25.00 | 33.60 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 123.60 | 127.50 | 84.40 | 151.10 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 105.40 | 107.10 | 98.40 | 123.40 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 141.20 | 142.20 | 137.10 | 148.20 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 37.60 | 41.00 | 34.60 | 52.60 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-DYWyx9F_.js | Raw bytes | 1 | 676.00 | 676.00 | 676.00 | 676.00 |
| chunk-DYWyx9F_.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-MBTG5L55.js | Raw bytes | 1 | 332378.00 | 332378.00 | 332378.00 | 332378.00 |
| main-MBTG5L55.js | Gzip bytes | 1 | 102190.00 | 102190.00 | 102190.00 | 102190.00 |
| polyfills-7R4CRVNH.js | Raw bytes | 1 | 34585.00 | 34585.00 | 34585.00 | 34585.00 |
| polyfills-7R4CRVNH.js | Gzip bytes | 1 | 12463.00 | 12463.00 | 12463.00 | 12463.00 |
| styles-N6NY6IZS.css | Raw bytes | 1 | 3516.00 | 3516.00 | 3516.00 | 3516.00 |
| styles-N6NY6IZS.css | Gzip bytes | 1 | 1331.00 | 1331.00 | 1331.00 | 1331.00 |

## Interaction coverage

- category: 15/15 completed, 15 with Event Timing entries.
- navigation: 15/15 completed, 15 with Event Timing entries.
- orders-first-page: 15/15 completed, 15 with Event Timing entries.
- search-three-keys: 15/15 completed, 15 with Event Timing entries.
- search: 15/15 completed, 15 with Event Timing entries.

<details>
<summary>Per-event diagnostics</summary>

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | keydown input delay (ms) | 15 | 0.20 | 1.90 | 0.10 | 2.20 |
| category | keydown processing (ms) | 15 | 20.40 | 22.30 | 18.30 | 26.20 |
| category | keydown presentation delay (ms) | 15 | 11.00 | 12.90 | 4.20 | 15.50 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 11 | 5.70 | 5.90 | 0.20 | 7.10 |
| category | keyup processing (ms) | 11 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 11 | 10.30 | 15.80 | 8.90 | 18.30 |
| category | keyup duration (ms) | 11 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 5 | 1.00 | 1.10 | 1.00 | 1.20 |
| category | mouseout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 5 | 15.00 | 15.00 | 14.80 | 15.00 |
| category | mouseout duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 5 | 1.00 | 1.10 | 1.00 | 1.20 |
| category | mouseover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 5 | 15.00 | 15.00 | 14.80 | 15.00 |
| category | mouseover duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 5 | 1.00 | 1.10 | 1.00 | 1.20 |
| category | pointerenter processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 5 | 15.00 | 15.00 | 14.80 | 15.00 |
| category | pointerenter duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 5 | 1.00 | 1.10 | 0.80 | 1.20 |
| category | pointerleave processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 5 | 15.00 | 15.00 | 14.80 | 15.20 |
| category | pointerleave duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 5 | 1.00 | 1.00 | 0.80 | 1.00 |
| category | pointerout processing (ms) | 5 | 0.00 | 0.20 | 0.00 | 0.20 |
| category | pointerout presentation delay (ms) | 5 | 15.00 | 15.00 | 14.80 | 15.20 |
| category | pointerout duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 5 | 1.00 | 1.10 | 0.80 | 1.20 |
| category | pointerover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.20 |
| category | pointerover presentation delay (ms) | 5 | 15.00 | 15.00 | 14.80 | 15.00 |
| category | pointerover duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.20 | 5.50 | 4.60 | 7.20 |
| navigation | click processing (ms) | 15 | 7.60 | 7.90 | 7.10 | 8.70 |
| navigation | click presentation delay (ms) | 15 | 3.40 | 8.20 | 2.70 | 10.20 |
| navigation | click duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| navigation | mousedown input delay (ms) | 15 | 4.20 | 4.40 | 3.50 | 5.70 |
| navigation | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.40 |
| navigation | mousedown presentation delay (ms) | 15 | 12.00 | 18.10 | 11.50 | 19.60 |
| navigation | mousedown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| navigation | mouseout input delay (ms) | 6 | 1.75 | 1.80 | 1.50 | 1.90 |
| navigation | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 6 | 14.35 | 14.50 | 14.10 | 22.20 |
| navigation | mouseout duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 24.00 |
| navigation | mouseover input delay (ms) | 6 | 1.75 | 1.80 | 1.50 | 1.90 |
| navigation | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseover presentation delay (ms) | 6 | 14.30 | 14.40 | 14.10 | 22.20 |
| navigation | mouseover duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 24.00 |
| navigation | mouseup input delay (ms) | 15 | 5.10 | 5.40 | 4.50 | 7.20 |
| navigation | mouseup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 11.00 | 16.80 | 10.50 | 18.60 |
| navigation | mouseup duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.70 | 2.90 | 2.10 | 4.30 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.50 | 1.00 | 1.80 |
| navigation | pointerdown presentation delay (ms) | 15 | 12.30 | 18.30 | 11.50 | 19.70 |
| navigation | pointerdown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| navigation | pointerenter input delay (ms) | 6 | 1.75 | 1.80 | 1.50 | 1.90 |
| navigation | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 6 | 14.40 | 14.50 | 14.10 | 22.20 |
| navigation | pointerenter duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 24.00 |
| navigation | pointerleave input delay (ms) | 6 | 1.55 | 1.70 | 1.30 | 1.80 |
| navigation | pointerleave processing (ms) | 6 | 0.00 | 0.20 | 0.00 | 0.20 |
| navigation | pointerleave presentation delay (ms) | 6 | 14.60 | 14.70 | 14.20 | 22.30 |
| navigation | pointerleave duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 24.00 |
| navigation | pointerout input delay (ms) | 6 | 1.55 | 1.60 | 1.20 | 1.70 |
| navigation | pointerout processing (ms) | 6 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 6 | 14.60 | 14.70 | 14.20 | 22.30 |
| navigation | pointerout duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 24.00 |
| navigation | pointerover input delay (ms) | 6 | 1.55 | 1.70 | 1.50 | 1.80 |
| navigation | pointerover processing (ms) | 6 | 0.10 | 0.10 | 0.00 | 0.30 |
| navigation | pointerover presentation delay (ms) | 6 | 14.40 | 14.50 | 14.10 | 22.20 |
| navigation | pointerover duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 24.00 |
| navigation | pointerup input delay (ms) | 15 | 5.00 | 5.20 | 4.20 | 6.90 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 0.30 |
| navigation | pointerup presentation delay (ms) | 15 | 11.10 | 16.80 | 10.50 | 18.60 |
| navigation | pointerup duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | click input delay (ms) | 15 | 5.00 | 5.30 | 4.60 | 5.70 |
| orders-first-page | click processing (ms) | 15 | 7.70 | 8.10 | 6.90 | 8.70 |
| orders-first-page | click presentation delay (ms) | 15 | 3.30 | 3.90 | 2.00 | 4.20 |
| orders-first-page | click duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.00 | 4.10 | 3.60 | 4.40 |
| orders-first-page | mousedown processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 12.00 | 12.10 | 11.30 | 12.40 |
| orders-first-page | mousedown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | mouseout input delay (ms) | 4 | 1.80 | 1.90 | 1.70 | 2.00 |
| orders-first-page | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 4 | 14.20 | 14.30 | 14.00 | 14.30 |
| orders-first-page | mouseout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | mouseover input delay (ms) | 4 | 1.80 | 1.90 | 1.70 | 2.00 |
| orders-first-page | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 4 | 14.20 | 14.30 | 14.00 | 14.30 |
| orders-first-page | mouseover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 4.90 | 5.20 | 4.60 | 5.50 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 11.00 | 11.20 | 10.30 | 11.40 |
| orders-first-page | mouseup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.50 | 2.70 | 2.20 | 2.90 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.50 | 1.20 | 1.70 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 12.00 | 12.20 | 11.60 | 12.40 |
| orders-first-page | pointerdown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | pointerenter input delay (ms) | 4 | 1.80 | 1.90 | 1.70 | 2.00 |
| orders-first-page | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 4 | 14.20 | 14.30 | 14.00 | 14.30 |
| orders-first-page | pointerenter duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | pointerleave input delay (ms) | 4 | 1.55 | 1.70 | 1.40 | 1.80 |
| orders-first-page | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | pointerleave presentation delay (ms) | 4 | 14.50 | 14.60 | 14.30 | 14.60 |
| orders-first-page | pointerleave duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | pointerout input delay (ms) | 4 | 1.40 | 1.50 | 1.30 | 1.60 |
| orders-first-page | pointerout processing (ms) | 4 | 0.10 | 0.10 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 4 | 14.50 | 14.60 | 14.30 | 14.60 |
| orders-first-page | pointerout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | pointerover input delay (ms) | 4 | 1.55 | 1.70 | 1.40 | 1.80 |
| orders-first-page | pointerover processing (ms) | 4 | 0.20 | 0.30 | 0.00 | 0.30 |
| orders-first-page | pointerover presentation delay (ms) | 4 | 14.30 | 14.30 | 14.10 | 14.30 |
| orders-first-page | pointerover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.70 | 4.90 | 4.30 | 5.30 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 0.40 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 11.10 | 11.30 | 10.50 | 11.40 |
| orders-first-page | pointerup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.20 | 1.40 | 0.30 | 1.70 |
| search-three-keys | input processing (ms) | 15 | 5.60 | 6.10 | 4.60 | 7.60 |
| search-three-keys | input presentation delay (ms) | 15 | 11.40 | 16.60 | 10.80 | 19.80 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.70 | 2.10 | 0.20 | 2.50 |
| search-three-keys | keydown processing (ms) | 15 | 1.10 | 1.20 | 0.90 | 1.60 |
| search-three-keys | keydown presentation delay (ms) | 15 | 22.50 | 23.80 | 15.70 | 28.50 |
| search-three-keys | keydown duration (ms) | 15 | 24.00 | 24.00 | 16.00 | 32.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.70 | 3.10 | 1.10 | 3.50 |
| search-three-keys | keypress processing (ms) | 15 | 8.80 | 9.50 | 7.60 | 10.30 |
| search-three-keys | keypress presentation delay (ms) | 15 | 13.80 | 17.70 | 9.90 | 18.40 |
| search-three-keys | keypress duration (ms) | 15 | 24.00 | 24.00 | 16.00 | 32.00 |
| search-three-keys | keyup input delay (ms) | 15 | 2.30 | 2.70 | 0.30 | 4.70 |
| search-three-keys | keyup processing (ms) | 15 | 0.10 | 0.10 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 20.80 | 21.70 | 14.10 | 23.90 |
| search-three-keys | keyup duration (ms) | 15 | 24.00 | 24.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput presentation delay (ms) | 15 | 40.00 | 40.00 | 31.80 | 56.00 |
| search | beforeinput duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 56.00 |
| search | input input delay (ms) | 15 | 1.40 | 1.60 | 1.00 | 1.90 |
| search | input processing (ms) | 15 | 13.80 | 17.10 | 13.10 | 25.80 |
| search | input presentation delay (ms) | 15 | 17.70 | 22.00 | 15.50 | 29.00 |
| search | input duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 56.00 |
| search | keydown input delay (ms) | 15 | 0.50 | 2.20 | 0.10 | 2.70 |
| search | keydown processing (ms) | 15 | 1.00 | 1.40 | 0.70 | 1.60 |
| search | keydown presentation delay (ms) | 15 | 38.10 | 38.90 | 29.10 | 52.50 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 56.00 |
| search | keypress input delay (ms) | 15 | 1.90 | 3.40 | 1.10 | 3.70 |
| search | keypress processing (ms) | 15 | 23.20 | 27.10 | 21.50 | 35.30 |
| search | keypress presentation delay (ms) | 15 | 14.50 | 16.60 | 5.90 | 19.20 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 56.00 |
| search | keyup input delay (ms) | 11 | 0.40 | 0.50 | 0.00 | 6.30 |
| search | keyup processing (ms) | 11 | 0.00 | 0.10 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 11 | 15.60 | 15.90 | 10.20 | 17.60 |
| search | keyup duration (ms) | 11 | 16.00 | 16.00 | 16.00 | 24.00 |

</details>

## LCP element selectors

- analytics (7/7) — `app-analytics > div.analytics-page > div.page-header > h1`
- dashboard (7/7) — `app-dashboard > div.dashboard > div.welcome-section > h1.welcome-title`
- products (7/7) — `app-products > div.products-page > div.page-header > h1`

## Lighthouse configuration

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

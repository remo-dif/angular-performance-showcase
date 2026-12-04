# Measurement summary

- gitSha: 64daa066196456aa22d2014a7aba815adf28df74
- date: 2026-12-04T11:05:44.998Z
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
| navigation | 48.00 (48.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 56.00 (48.00–64.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 40.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 68.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3151.92 | 3151.96 | 3151.68 | 3152.27 |
| analytics | largest-contentful-paint | 7 | 9560.40 | 9564.72 | 9557.53 | 9567.94 |
| analytics | speed-index | 7 | 3151.92 | 3151.96 | 3151.68 | 3152.27 |
| analytics | total-blocking-time | 7 | 57.00 | 62.00 | 55.00 | 65.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714566.00 | 1714566.00 | 1714566.00 | 1714566.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 394.74 | 401.86 | 388.27 | 402.18 |
| analytics | interactive | 7 | 9560.40 | 9564.72 | 9557.53 | 9567.94 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3152.46 | 3153.29 | 3152.22 | 3153.31 |
| dashboard | largest-contentful-paint | 7 | 3560.69 | 3561.37 | 3559.93 | 3567.76 |
| dashboard | speed-index | 7 | 3152.46 | 3153.29 | 3152.22 | 3153.31 |
| dashboard | total-blocking-time | 7 | 57.00 | 58.00 | 55.00 | 64.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460203.00 | 460203.00 | 460203.00 | 460203.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 360.83 | 367.52 | 354.60 | 369.86 |
| dashboard | interactive | 7 | 3560.69 | 3561.37 | 3559.93 | 3567.76 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 83.00 | 83.00 |
| products | first-contentful-paint | 7 | 3152.01 | 3152.17 | 3151.91 | 3153.39 |
| products | largest-contentful-paint | 7 | 3728.91 | 3730.08 | 3725.01 | 3730.25 |
| products | speed-index | 7 | 3152.01 | 3152.17 | 3151.91 | 3153.39 |
| products | total-blocking-time | 7 | 75.00 | 77.00 | 72.00 | 77.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485900.00 | 485900.00 | 485900.00 | 485900.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 501.79 | 508.74 | 492.35 | 512.72 |
| products | interactive | 7 | 3728.91 | 3730.08 | 3725.01 | 3730.25 |
| category | Benchmark target to ready frame (ms) | 15 | 30.10 | 31.10 | 25.10 | 33.70 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 37.90 | 38.50 | 36.40 | 39.50 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 85.50 | 88.30 | 81.30 | 100.30 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 138.70 | 141.40 | 135.30 | 151.00 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 34.90 | 36.30 | 29.10 | 38.00 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-DSIQCJOY.js | Raw bytes | 1 | 416110.00 | 416110.00 | 416110.00 | 416110.00 |
| main-DSIQCJOY.js | Gzip bytes | 1 | 123057.00 | 123057.00 | 123057.00 | 123057.00 |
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
| category | keydown input delay (ms) | 15 | 0.20 | 0.40 | 0.10 | 2.00 |
| category | keydown processing (ms) | 15 | 19.50 | 20.00 | 17.70 | 20.80 |
| category | keydown presentation delay (ms) | 15 | 12.30 | 19.70 | 5.10 | 20.80 |
| category | keydown duration (ms) | 15 | 32.00 | 40.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 10 | 0.40 | 4.80 | 0.10 | 5.60 |
| category | keyup processing (ms) | 10 | 0.10 | 0.20 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 10 | 15.60 | 15.70 | 10.40 | 19.00 |
| category | keyup duration (ms) | 10 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 7 | 1.00 | 1.30 | 1.00 | 1.50 |
| category | mouseout processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 7 | 15.00 | 15.00 | 14.50 | 15.00 |
| category | mouseout duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 7 | 1.00 | 1.30 | 1.00 | 1.50 |
| category | mouseover processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 7 | 15.00 | 15.00 | 14.50 | 15.00 |
| category | mouseover duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 7 | 1.00 | 1.10 | 1.00 | 1.30 |
| category | pointerenter processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 7 | 15.00 | 15.00 | 14.70 | 15.00 |
| category | pointerenter duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 7 | 1.00 | 1.10 | 0.80 | 1.30 |
| category | pointerleave processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 7 | 15.00 | 15.10 | 14.70 | 15.20 |
| category | pointerleave duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 7 | 1.00 | 1.10 | 0.80 | 1.30 |
| category | pointerout processing (ms) | 7 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | pointerout presentation delay (ms) | 7 | 15.00 | 15.10 | 14.70 | 15.20 |
| category | pointerout duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 7 | 1.00 | 1.10 | 0.80 | 1.30 |
| category | pointerover processing (ms) | 7 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | pointerover presentation delay (ms) | 7 | 15.00 | 15.00 | 14.70 | 15.00 |
| category | pointerover duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.00 | 5.20 | 4.80 | 5.80 |
| navigation | click processing (ms) | 15 | 20.20 | 20.80 | 18.80 | 20.90 |
| navigation | click presentation delay (ms) | 15 | 22.80 | 23.30 | 21.90 | 24.00 |
| navigation | click duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mousedown input delay (ms) | 15 | 4.00 | 4.10 | 3.60 | 4.80 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.30 |
| navigation | mousedown presentation delay (ms) | 15 | 43.90 | 44.10 | 43.10 | 44.10 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseout input delay (ms) | 9 | 1.80 | 1.90 | 1.60 | 2.00 |
| navigation | mouseout processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 9 | 46.20 | 46.30 | 46.00 | 46.40 |
| navigation | mouseout duration (ms) | 9 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseover input delay (ms) | 9 | 1.80 | 1.90 | 1.60 | 2.00 |
| navigation | mouseover processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 9 | 46.20 | 46.30 | 46.00 | 46.40 |
| navigation | mouseover duration (ms) | 9 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseup input delay (ms) | 15 | 4.90 | 5.10 | 4.60 | 5.80 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 43.00 | 43.20 | 42.20 | 43.30 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.60 | 2.70 | 2.20 | 3.10 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.50 | 1.20 | 1.70 |
| navigation | pointerdown presentation delay (ms) | 15 | 44.00 | 44.10 | 43.20 | 44.40 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerenter input delay (ms) | 9 | 1.70 | 1.90 | 1.60 | 2.00 |
| navigation | pointerenter processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | pointerenter presentation delay (ms) | 9 | 46.30 | 46.30 | 46.00 | 46.40 |
| navigation | pointerenter duration (ms) | 9 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerleave input delay (ms) | 9 | 1.50 | 1.70 | 1.40 | 1.80 |
| navigation | pointerleave processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 9 | 46.50 | 46.50 | 46.20 | 46.60 |
| navigation | pointerleave duration (ms) | 9 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerout input delay (ms) | 9 | 1.50 | 1.60 | 1.30 | 1.80 |
| navigation | pointerout processing (ms) | 9 | 0.10 | 0.10 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 9 | 46.50 | 46.50 | 46.20 | 46.60 |
| navigation | pointerout duration (ms) | 9 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerover input delay (ms) | 9 | 1.50 | 1.70 | 1.40 | 1.80 |
| navigation | pointerover processing (ms) | 9 | 0.20 | 0.20 | 0.00 | 0.30 |
| navigation | pointerover presentation delay (ms) | 9 | 46.30 | 46.30 | 46.00 | 46.50 |
| navigation | pointerover duration (ms) | 9 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerup input delay (ms) | 15 | 4.70 | 4.90 | 4.30 | 5.50 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.40 |
| navigation | pointerup presentation delay (ms) | 15 | 43.10 | 43.30 | 42.20 | 43.50 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| orders-first-page | click input delay (ms) | 15 | 5.20 | 5.80 | 4.70 | 7.20 |
| orders-first-page | click processing (ms) | 15 | 21.10 | 23.80 | 19.80 | 26.90 |
| orders-first-page | click presentation delay (ms) | 15 | 26.90 | 31.10 | 22.00 | 31.90 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.00 | 4.40 | 3.80 | 5.90 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.80 | 52.10 | 43.80 | 59.90 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | mouseout input delay (ms) | 6 | 1.70 | 1.80 | 1.50 | 1.90 |
| orders-first-page | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.20 |
| orders-first-page | mouseout presentation delay (ms) | 6 | 54.15 | 54.40 | 46.30 | 62.10 |
| orders-first-page | mouseout duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | mouseover input delay (ms) | 6 | 1.75 | 1.90 | 1.50 | 1.90 |
| orders-first-page | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 6 | 54.15 | 54.40 | 46.30 | 62.10 |
| orders-first-page | mouseover duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.10 | 5.80 | 4.70 | 7.00 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.70 | 51.10 | 42.70 | 58.80 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.70 | 3.10 | 2.40 | 4.40 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.50 | 1.20 | 1.90 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 51.90 | 52.10 | 43.80 | 59.90 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | pointerenter input delay (ms) | 6 | 1.70 | 1.80 | 1.50 | 1.90 |
| orders-first-page | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 6 | 54.25 | 54.40 | 46.30 | 62.10 |
| orders-first-page | pointerenter duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | pointerleave input delay (ms) | 6 | 1.55 | 1.60 | 1.30 | 1.70 |
| orders-first-page | pointerleave processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 6 | 54.40 | 54.60 | 46.50 | 62.30 |
| orders-first-page | pointerleave duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | pointerout input delay (ms) | 6 | 1.45 | 1.50 | 1.30 | 1.70 |
| orders-first-page | pointerout processing (ms) | 6 | 0.05 | 0.10 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 6 | 54.40 | 54.60 | 46.50 | 62.30 |
| orders-first-page | pointerout duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | pointerover input delay (ms) | 6 | 1.55 | 1.60 | 1.30 | 1.70 |
| orders-first-page | pointerover processing (ms) | 6 | 0.20 | 0.20 | 0.10 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 6 | 54.25 | 54.40 | 46.30 | 62.10 |
| orders-first-page | pointerover duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.90 | 5.50 | 4.40 | 6.80 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.30 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 50.70 | 51.20 | 42.80 | 58.90 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.00 | 1.10 | 0.40 | 1.50 |
| search-three-keys | input processing (ms) | 15 | 5.30 | 5.80 | 4.20 | 6.40 |
| search-three-keys | input presentation delay (ms) | 15 | 11.70 | 12.10 | 10.60 | 19.90 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.50 | 1.90 | 0.20 | 3.80 |
| search-three-keys | keydown processing (ms) | 15 | 1.00 | 1.10 | 0.90 | 1.20 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.90 | 22.10 | 15.70 | 23.80 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.60 | 2.90 | 1.10 | 3.80 |
| search-three-keys | keypress processing (ms) | 15 | 8.10 | 8.30 | 7.50 | 8.60 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.50 | 13.40 | 9.50 | 18.40 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 2.00 | 2.30 | 0.40 | 3.80 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.60 | 22.20 | 13.80 | 23.80 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.30 | 0.90 | 1.40 |
| search | input processing (ms) | 15 | 13.30 | 14.40 | 12.30 | 15.00 |
| search | input presentation delay (ms) | 15 | 17.90 | 18.70 | 10.00 | 25.40 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 0.30 | 2.10 | 0.20 | 2.40 |
| search | keydown processing (ms) | 15 | 1.00 | 1.20 | 0.80 | 1.30 |
| search | keydown presentation delay (ms) | 15 | 36.60 | 38.50 | 29.10 | 46.90 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keypress input delay (ms) | 15 | 1.50 | 3.10 | 1.10 | 3.70 |
| search | keypress processing (ms) | 15 | 21.70 | 22.80 | 20.30 | 24.90 |
| search | keypress presentation delay (ms) | 15 | 13.80 | 15.80 | 7.50 | 22.10 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keyup input delay (ms) | 7 | 0.30 | 4.50 | 0.30 | 5.50 |
| search | keyup processing (ms) | 7 | 0.00 | 0.10 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 7 | 15.70 | 15.70 | 11.40 | 18.50 |
| search | keyup duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 24.00 |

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

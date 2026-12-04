# Measurement summary

- gitSha: 5189b65ca7b58cab9a97cb7d7f21c9cd44b58f88
- date: 2026-12-04T10:15:58.891Z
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
| navigation | 48.00 (48.00–56.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 56.00 (48.00–56.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 68.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3152.70 | 3153.18 | 3151.77 | 3153.73 |
| analytics | largest-contentful-paint | 7 | 9561.05 | 9563.27 | 9557.77 | 9570.59 |
| analytics | speed-index | 7 | 3152.70 | 3153.18 | 3151.77 | 3153.73 |
| analytics | total-blocking-time | 7 | 57.00 | 60.00 | 55.00 | 65.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714480.00 | 1714480.00 | 1714480.00 | 1714480.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 396.56 | 400.01 | 382.42 | 402.70 |
| analytics | interactive | 7 | 9561.05 | 9563.27 | 9557.77 | 9570.59 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3152.17 | 3152.96 | 3151.96 | 3152.97 |
| dashboard | largest-contentful-paint | 7 | 3560.44 | 3561.94 | 3557.26 | 3564.13 |
| dashboard | speed-index | 7 | 3152.17 | 3152.96 | 3151.96 | 3152.97 |
| dashboard | total-blocking-time | 7 | 56.00 | 59.00 | 54.00 | 61.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460117.00 | 460117.00 | 460117.00 | 460117.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 360.15 | 364.56 | 358.93 | 372.64 |
| dashboard | interactive | 7 | 3560.44 | 3561.94 | 3557.26 | 3564.13 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 83.00 | 83.00 |
| products | first-contentful-paint | 7 | 3152.13 | 3152.48 | 3151.74 | 3152.65 |
| products | largest-contentful-paint | 7 | 3726.73 | 3730.45 | 3722.61 | 3730.97 |
| products | speed-index | 7 | 3152.13 | 3152.48 | 3151.74 | 3152.65 |
| products | total-blocking-time | 7 | 73.00 | 77.00 | 70.00 | 77.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485814.00 | 485814.00 | 485814.00 | 485814.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 497.81 | 502.72 | 483.29 | 526.81 |
| products | interactive | 7 | 3726.73 | 3730.45 | 3722.61 | 3730.97 |
| category | Benchmark target to ready frame (ms) | 15 | 26.60 | 29.00 | 24.60 | 30.60 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 38.90 | 39.90 | 37.00 | 43.70 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 86.50 | 88.30 | 82.90 | 90.70 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 138.70 | 140.90 | 128.90 | 148.10 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 35.20 | 36.30 | 29.90 | 42.10 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-QIFVSPOQ.js | Raw bytes | 1 | 416024.00 | 416024.00 | 416024.00 | 416024.00 |
| main-QIFVSPOQ.js | Gzip bytes | 1 | 123026.00 | 123026.00 | 123026.00 | 123026.00 |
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
| category | keydown input delay (ms) | 15 | 0.30 | 1.70 | 0.10 | 2.40 |
| category | keydown processing (ms) | 15 | 19.00 | 19.70 | 18.20 | 21.70 |
| category | keydown presentation delay (ms) | 15 | 11.60 | 13.00 | 4.60 | 19.80 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 12 | 4.95 | 5.40 | 0.00 | 5.70 |
| category | keyup processing (ms) | 12 | 0.15 | 0.20 | 0.00 | 0.30 |
| category | keyup presentation delay (ms) | 12 | 10.95 | 11.20 | 10.20 | 19.10 |
| category | keyup duration (ms) | 12 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 4 | 1.00 | 1.00 | 1.00 | 1.10 |
| category | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 4 | 15.00 | 15.00 | 14.90 | 15.00 |
| category | mouseout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 4 | 1.00 | 1.00 | 1.00 | 1.10 |
| category | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 4 | 15.00 | 15.00 | 14.90 | 15.00 |
| category | mouseover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 4 | 1.00 | 1.00 | 1.00 | 1.10 |
| category | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 4 | 15.00 | 15.00 | 14.90 | 15.00 |
| category | pointerenter duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 4 | 1.00 | 1.00 | 1.00 | 1.10 |
| category | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 4 | 15.00 | 15.00 | 14.90 | 15.00 |
| category | pointerleave duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 4 | 1.00 | 1.00 | 1.00 | 1.00 |
| category | pointerout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.10 |
| category | pointerout presentation delay (ms) | 4 | 15.00 | 15.00 | 14.90 | 15.00 |
| category | pointerout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 4 | 1.00 | 1.00 | 1.00 | 1.10 |
| category | pointerover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerover presentation delay (ms) | 4 | 15.00 | 15.00 | 14.90 | 15.00 |
| category | pointerover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.10 | 5.50 | 4.70 | 7.70 |
| navigation | click processing (ms) | 15 | 20.20 | 21.30 | 18.90 | 21.80 |
| navigation | click presentation delay (ms) | 15 | 22.90 | 23.50 | 21.40 | 28.00 |
| navigation | click duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | mousedown input delay (ms) | 15 | 4.20 | 4.50 | 3.60 | 6.80 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.40 |
| navigation | mousedown presentation delay (ms) | 15 | 43.80 | 44.30 | 43.30 | 50.40 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | mouseout input delay (ms) | 5 | 1.80 | 3.40 | 1.40 | 3.60 |
| navigation | mouseout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | mouseout presentation delay (ms) | 5 | 46.50 | 52.40 | 46.20 | 52.60 |
| navigation | mouseout duration (ms) | 5 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | mouseover input delay (ms) | 5 | 1.90 | 3.40 | 1.50 | 3.60 |
| navigation | mouseover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 5 | 46.50 | 52.40 | 46.10 | 52.60 |
| navigation | mouseover duration (ms) | 5 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | mouseup input delay (ms) | 15 | 5.00 | 5.50 | 4.70 | 7.70 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 43.00 | 43.30 | 42.30 | 49.50 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.70 | 2.80 | 2.30 | 4.60 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.70 | 1.10 | 2.20 |
| navigation | pointerdown presentation delay (ms) | 15 | 44.10 | 44.30 | 43.50 | 50.60 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | pointerenter input delay (ms) | 5 | 1.80 | 3.40 | 1.40 | 3.60 |
| navigation | pointerenter processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 5 | 46.60 | 52.40 | 46.20 | 52.60 |
| navigation | pointerenter duration (ms) | 5 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerleave input delay (ms) | 5 | 1.50 | 3.20 | 1.30 | 3.40 |
| navigation | pointerleave processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 5 | 46.70 | 52.70 | 46.50 | 52.80 |
| navigation | pointerleave duration (ms) | 5 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerout input delay (ms) | 5 | 1.50 | 3.20 | 1.20 | 3.30 |
| navigation | pointerout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | pointerout presentation delay (ms) | 5 | 46.70 | 52.70 | 46.50 | 52.80 |
| navigation | pointerout duration (ms) | 5 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerover input delay (ms) | 5 | 1.50 | 3.20 | 1.30 | 3.40 |
| navigation | pointerover processing (ms) | 5 | 0.20 | 0.30 | 0.10 | 0.30 |
| navigation | pointerover presentation delay (ms) | 5 | 46.60 | 52.40 | 46.20 | 52.60 |
| navigation | pointerover duration (ms) | 5 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerup input delay (ms) | 15 | 4.90 | 5.20 | 4.50 | 7.40 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 0.40 |
| navigation | pointerup presentation delay (ms) | 15 | 43.00 | 43.30 | 42.50 | 49.50 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| orders-first-page | click input delay (ms) | 15 | 5.10 | 5.70 | 4.60 | 7.30 |
| orders-first-page | click processing (ms) | 15 | 21.20 | 21.50 | 19.90 | 22.80 |
| orders-first-page | click presentation delay (ms) | 15 | 28.80 | 29.60 | 21.90 | 30.20 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.00 | 4.40 | 3.70 | 5.50 |
| orders-first-page | mousedown processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.40 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.40 | 51.90 | 43.80 | 52.10 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseout input delay (ms) | 2 | 1.75 | 2.00 | 1.50 | 2.00 |
| orders-first-page | mouseout processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 2 | 54.25 | 54.50 | 54.00 | 54.50 |
| orders-first-page | mouseout duration (ms) | 2 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders-first-page | mouseover input delay (ms) | 2 | 1.75 | 2.00 | 1.50 | 2.00 |
| orders-first-page | mouseover processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 2 | 54.25 | 54.50 | 54.00 | 54.50 |
| orders-first-page | mouseover duration (ms) | 2 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.10 | 5.50 | 4.60 | 7.10 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.20 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.30 | 50.90 | 42.90 | 51.10 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.60 | 2.80 | 2.10 | 4.30 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.70 | 1.10 | 1.80 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 51.60 | 52.00 | 44.00 | 52.20 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerenter input delay (ms) | 2 | 1.75 | 2.00 | 1.50 | 2.00 |
| orders-first-page | pointerenter processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 2 | 54.25 | 54.50 | 54.00 | 54.50 |
| orders-first-page | pointerenter duration (ms) | 2 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders-first-page | pointerleave input delay (ms) | 2 | 1.55 | 1.70 | 1.40 | 1.70 |
| orders-first-page | pointerleave processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 2 | 54.45 | 54.60 | 54.30 | 54.60 |
| orders-first-page | pointerleave duration (ms) | 2 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders-first-page | pointerout input delay (ms) | 2 | 1.50 | 1.60 | 1.40 | 1.60 |
| orders-first-page | pointerout processing (ms) | 2 | 0.05 | 0.10 | 0.00 | 0.10 |
| orders-first-page | pointerout presentation delay (ms) | 2 | 54.45 | 54.60 | 54.30 | 54.60 |
| orders-first-page | pointerout duration (ms) | 2 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders-first-page | pointerover input delay (ms) | 2 | 1.55 | 1.70 | 1.40 | 1.70 |
| orders-first-page | pointerover processing (ms) | 2 | 0.20 | 0.30 | 0.10 | 0.30 |
| orders-first-page | pointerover presentation delay (ms) | 2 | 54.25 | 54.50 | 54.00 | 54.50 |
| orders-first-page | pointerover duration (ms) | 2 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.90 | 5.30 | 4.30 | 6.90 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.30 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 50.50 | 50.90 | 42.90 | 51.20 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.10 | 1.20 | 0.40 | 1.70 |
| search-three-keys | input processing (ms) | 15 | 4.90 | 5.20 | 4.10 | 6.20 |
| search-three-keys | input presentation delay (ms) | 15 | 12.00 | 12.20 | 11.30 | 19.70 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.20 | 5.10 |
| search-three-keys | keydown processing (ms) | 15 | 1.00 | 1.10 | 0.80 | 1.50 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.80 | 16.00 | 15.70 | 23.90 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.80 | 3.00 | 1.10 | 5.10 |
| search-three-keys | keypress processing (ms) | 15 | 7.80 | 8.10 | 7.20 | 8.40 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.80 | 11.20 | 10.10 | 18.60 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 1.70 | 2.20 | 1.10 | 6.00 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.30 |
| search-three-keys | keyup presentation delay (ms) | 15 | 15.00 | 15.80 | 14.10 | 23.80 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 40.00 | 31.80 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.10 | 1.40 | 0.90 | 1.50 |
| search | input processing (ms) | 15 | 15.20 | 15.70 | 14.50 | 17.20 |
| search | input presentation delay (ms) | 15 | 16.00 | 16.40 | 14.90 | 23.20 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 0.20 | 0.20 | 0.10 | 1.80 |
| search | keydown processing (ms) | 15 | 1.20 | 1.30 | 1.00 | 1.50 |
| search | keydown presentation delay (ms) | 15 | 38.50 | 38.70 | 29.10 | 38.80 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 1.40 | 1.60 | 1.20 | 2.90 |
| search | keypress processing (ms) | 15 | 23.50 | 24.20 | 22.10 | 27.50 |
| search | keypress presentation delay (ms) | 15 | 14.20 | 15.30 | 6.50 | 16.50 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | keyup input delay (ms) | 9 | 4.60 | 4.90 | 0.30 | 5.30 |
| search | keyup processing (ms) | 9 | 0.00 | 0.10 | 0.00 | 0.10 |
| search | keyup presentation delay (ms) | 9 | 11.50 | 15.50 | 10.70 | 18.80 |
| search | keyup duration (ms) | 9 | 16.00 | 16.00 | 16.00 | 24.00 |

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

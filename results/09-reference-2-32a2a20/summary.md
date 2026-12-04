# Measurement summary

- gitSha: 32a2a20c6eab88d5429d172bbbad46ffd3c340e5
- date: 2026-12-04T10:29:49.531Z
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
| navigation | 48.00 (48.00–64.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 56.00 (56.00–64.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3152.86 | 3153.29 | 3152.01 | 3153.79 |
| analytics | largest-contentful-paint | 7 | 9560.69 | 9565.84 | 9559.01 | 9567.94 |
| analytics | speed-index | 7 | 3152.86 | 3153.29 | 3152.01 | 3153.79 |
| analytics | total-blocking-time | 7 | 56.00 | 62.00 | 55.00 | 63.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714480.00 | 1714480.00 | 1714480.00 | 1714480.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 396.30 | 401.14 | 389.12 | 409.37 |
| analytics | interactive | 7 | 9560.69 | 9565.84 | 9559.01 | 9567.94 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3152.83 | 3153.69 | 3152.11 | 3153.93 |
| dashboard | largest-contentful-paint | 7 | 3564.16 | 3564.74 | 3560.48 | 3565.89 |
| dashboard | speed-index | 7 | 3152.83 | 3153.69 | 3152.11 | 3153.93 |
| dashboard | total-blocking-time | 7 | 60.00 | 61.00 | 56.00 | 61.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460117.00 | 460117.00 | 460117.00 | 460117.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 364.02 | 368.26 | 359.78 | 370.26 |
| dashboard | interactive | 7 | 3564.16 | 3564.74 | 3560.48 | 3565.89 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 83.00 | 83.00 |
| products | first-contentful-paint | 7 | 3152.78 | 3153.99 | 3151.99 | 3154.54 |
| products | largest-contentful-paint | 7 | 3728.87 | 3733.17 | 3723.99 | 3743.81 |
| products | speed-index | 7 | 3152.78 | 3153.99 | 3151.99 | 3154.54 |
| products | total-blocking-time | 7 | 74.00 | 79.00 | 71.00 | 87.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485814.00 | 485814.00 | 485814.00 | 485814.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 491.76 | 528.36 | 485.10 | 537.17 |
| products | interactive | 7 | 3728.87 | 3733.17 | 3723.99 | 3743.81 |
| category | Benchmark target to ready frame (ms) | 15 | 28.10 | 30.30 | 24.30 | 33.50 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 39.10 | 41.60 | 36.40 | 56.10 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 93.10 | 98.60 | 84.00 | 101.20 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 139.80 | 142.10 | 135.40 | 152.70 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 35.70 | 36.20 | 32.70 | 43.30 |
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
| category | keydown input delay (ms) | 15 | 0.20 | 0.30 | 0.10 | 2.00 |
| category | keydown processing (ms) | 15 | 19.60 | 21.50 | 18.10 | 22.10 |
| category | keydown presentation delay (ms) | 15 | 10.50 | 13.60 | 4.90 | 18.40 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 12 | 4.90 | 5.30 | 0.30 | 6.70 |
| category | keyup processing (ms) | 12 | 0.05 | 0.20 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 12 | 11.20 | 11.40 | 9.10 | 18.80 |
| category | keyup duration (ms) | 12 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 5 | 1.20 | 1.30 | 1.00 | 1.30 |
| category | mouseout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 5 | 14.80 | 14.90 | 14.70 | 15.00 |
| category | mouseout duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 5 | 1.20 | 1.30 | 1.00 | 1.30 |
| category | mouseover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 5 | 14.80 | 14.90 | 14.70 | 15.00 |
| category | mouseover duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 5 | 1.20 | 1.30 | 1.00 | 1.30 |
| category | pointerenter processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 5 | 14.80 | 14.90 | 14.70 | 15.00 |
| category | pointerenter duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 5 | 1.20 | 1.30 | 1.00 | 1.30 |
| category | pointerleave processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 5 | 14.80 | 14.90 | 14.70 | 15.00 |
| category | pointerleave duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 5 | 1.00 | 1.10 | 1.00 | 1.20 |
| category | pointerout processing (ms) | 5 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | pointerout presentation delay (ms) | 5 | 14.90 | 15.00 | 14.70 | 15.00 |
| category | pointerout duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 5 | 1.20 | 1.30 | 1.00 | 1.30 |
| category | pointerover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerover presentation delay (ms) | 5 | 14.80 | 14.90 | 14.70 | 15.00 |
| category | pointerover duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.30 | 5.70 | 4.80 | 8.80 |
| navigation | click processing (ms) | 15 | 20.40 | 23.50 | 18.90 | 30.30 |
| navigation | click presentation delay (ms) | 15 | 23.10 | 24.90 | 21.40 | 29.10 |
| navigation | click duration (ms) | 15 | 48.00 | 56.00 | 48.00 | 64.00 |
| navigation | mousedown input delay (ms) | 15 | 4.10 | 4.60 | 3.90 | 7.30 |
| navigation | mousedown processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 43.90 | 50.80 | 43.20 | 56.50 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 56.00 | 48.00 | 64.00 |
| navigation | mouseout input delay (ms) | 6 | 1.90 | 2.00 | 1.30 | 2.50 |
| navigation | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 6 | 46.40 | 54.10 | 45.50 | 54.40 |
| navigation | mouseout duration (ms) | 6 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | mouseover input delay (ms) | 6 | 1.95 | 2.00 | 1.50 | 2.50 |
| navigation | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | mouseover presentation delay (ms) | 6 | 46.30 | 54.00 | 45.50 | 54.30 |
| navigation | mouseover duration (ms) | 6 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | mouseup input delay (ms) | 15 | 5.00 | 5.70 | 4.80 | 8.80 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 43.00 | 49.90 | 42.50 | 55.20 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 56.00 | 48.00 | 64.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.80 | 3.20 | 2.50 | 5.70 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.60 | 1.20 | 1.80 |
| navigation | pointerdown presentation delay (ms) | 15 | 44.10 | 51.00 | 43.40 | 56.70 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 56.00 | 48.00 | 64.00 |
| navigation | pointerenter input delay (ms) | 6 | 1.90 | 2.00 | 1.30 | 2.50 |
| navigation | pointerenter processing (ms) | 6 | 0.00 | 0.10 | 0.00 | 0.10 |
| navigation | pointerenter presentation delay (ms) | 6 | 46.45 | 54.10 | 45.50 | 54.40 |
| navigation | pointerenter duration (ms) | 6 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerleave input delay (ms) | 6 | 1.80 | 1.90 | 1.30 | 2.30 |
| navigation | pointerleave processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 6 | 46.45 | 54.20 | 45.70 | 54.70 |
| navigation | pointerleave duration (ms) | 6 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerout input delay (ms) | 6 | 1.70 | 1.90 | 1.20 | 2.30 |
| navigation | pointerout processing (ms) | 6 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 6 | 46.45 | 54.20 | 45.70 | 54.70 |
| navigation | pointerout duration (ms) | 6 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerover input delay (ms) | 6 | 1.80 | 1.90 | 1.30 | 2.30 |
| navigation | pointerover processing (ms) | 6 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | pointerover presentation delay (ms) | 6 | 46.45 | 54.10 | 45.50 | 54.50 |
| navigation | pointerover duration (ms) | 6 | 48.00 | 56.00 | 48.00 | 56.00 |
| navigation | pointerup input delay (ms) | 15 | 4.80 | 5.50 | 4.50 | 8.30 |
| navigation | pointerup processing (ms) | 15 | 0.30 | 0.30 | 0.10 | 0.50 |
| navigation | pointerup presentation delay (ms) | 15 | 43.10 | 49.90 | 42.50 | 55.20 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | click input delay (ms) | 15 | 5.30 | 6.30 | 4.80 | 9.50 |
| orders-first-page | click processing (ms) | 15 | 22.20 | 23.00 | 21.00 | 26.00 |
| orders-first-page | click presentation delay (ms) | 15 | 29.50 | 30.20 | 27.10 | 34.20 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.20 | 5.20 | 3.70 | 6.20 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.40 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.90 | 57.40 | 50.60 | 59.30 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mouseout input delay (ms) | 3 | 1.80 | 1.90 | 1.70 | 1.90 |
| orders-first-page | mouseout processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 3 | 54.30 | 62.10 | 54.20 | 62.10 |
| orders-first-page | mouseout duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mouseover input delay (ms) | 3 | 1.90 | 2.10 | 1.80 | 2.10 |
| orders-first-page | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 3 | 54.20 | 61.90 | 54.10 | 61.90 |
| orders-first-page | mouseover duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.20 | 6.20 | 4.60 | 9.40 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.90 | 54.60 | 49.70 | 58.30 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.80 | 3.60 | 2.20 | 4.90 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.60 | 1.20 | 1.70 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 51.90 | 57.80 | 50.80 | 59.30 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerenter input delay (ms) | 3 | 1.80 | 1.90 | 1.70 | 1.90 |
| orders-first-page | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 3 | 54.30 | 62.10 | 54.20 | 62.10 |
| orders-first-page | pointerenter duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerleave input delay (ms) | 3 | 1.70 | 1.90 | 1.70 | 1.90 |
| orders-first-page | pointerleave processing (ms) | 3 | 0.00 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerleave presentation delay (ms) | 3 | 54.50 | 62.30 | 54.30 | 62.30 |
| orders-first-page | pointerleave duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerout input delay (ms) | 3 | 1.70 | 1.70 | 1.50 | 1.70 |
| orders-first-page | pointerout processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerout presentation delay (ms) | 3 | 54.50 | 62.30 | 54.30 | 62.30 |
| orders-first-page | pointerout duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerover input delay (ms) | 3 | 1.70 | 1.90 | 1.70 | 1.90 |
| orders-first-page | pointerover processing (ms) | 3 | 0.00 | 0.10 | 0.00 | 0.10 |
| orders-first-page | pointerover presentation delay (ms) | 3 | 54.30 | 62.10 | 54.20 | 62.10 |
| orders-first-page | pointerover duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.90 | 6.00 | 4.40 | 9.20 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.40 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 50.90 | 54.60 | 49.80 | 58.30 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | input input delay (ms) | 15 | 1.10 | 1.30 | 0.40 | 1.60 |
| search-three-keys | input processing (ms) | 15 | 5.20 | 5.50 | 4.20 | 5.90 |
| search-three-keys | input presentation delay (ms) | 15 | 11.50 | 11.90 | 11.00 | 12.30 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.20 | 2.20 |
| search-three-keys | keydown processing (ms) | 15 | 1.00 | 1.00 | 0.80 | 1.50 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.80 | 15.90 | 15.70 | 23.40 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.50 | 3.00 | 1.10 | 3.10 |
| search-three-keys | keypress processing (ms) | 15 | 8.00 | 8.20 | 7.40 | 9.00 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.40 | 11.00 | 9.30 | 15.90 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 2.20 | 2.80 | 1.20 | 3.90 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.60 | 14.70 | 14.00 | 21.20 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 40.00 | 31.80 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.30 | 1.00 | 1.40 |
| search | input processing (ms) | 15 | 14.00 | 15.00 | 13.60 | 17.60 |
| search | input presentation delay (ms) | 15 | 16.80 | 17.00 | 9.00 | 21.10 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.00 | 2.90 |
| search | keydown processing (ms) | 15 | 1.00 | 1.20 | 0.80 | 1.50 |
| search | keydown presentation delay (ms) | 15 | 36.50 | 38.90 | 28.90 | 43.80 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keypress input delay (ms) | 15 | 1.40 | 2.80 | 1.10 | 4.20 |
| search | keypress processing (ms) | 15 | 22.60 | 24.30 | 21.20 | 27.10 |
| search | keypress presentation delay (ms) | 15 | 12.70 | 16.10 | 6.10 | 16.80 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keyup input delay (ms) | 6 | 0.20 | 0.50 | 0.00 | 0.50 |
| search | keyup processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 6 | 15.80 | 15.80 | 15.50 | 15.90 |
| search | keyup duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |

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

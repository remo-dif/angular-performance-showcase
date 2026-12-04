# Measurement summary

- gitSha: 5189b65ca7b58cab9a97cb7d7f21c9cd44b58f88
- date: 2026-12-04T10:11:20.371Z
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
| orders-first-page | 56.00 (48.00–56.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3152.23 | 3152.58 | 3151.63 | 3152.72 |
| analytics | largest-contentful-paint | 7 | 9560.77 | 9561.34 | 9558.70 | 9565.44 |
| analytics | speed-index | 7 | 3152.23 | 3152.58 | 3151.63 | 3152.72 |
| analytics | total-blocking-time | 7 | 57.00 | 58.00 | 55.00 | 63.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714480.00 | 1714480.00 | 1714480.00 | 1714480.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 394.60 | 397.13 | 385.61 | 398.97 |
| analytics | interactive | 7 | 9560.77 | 9561.34 | 9558.70 | 9565.44 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3152.87 | 3154.08 | 3152.31 | 3162.14 |
| dashboard | largest-contentful-paint | 7 | 3561.47 | 3562.12 | 3558.33 | 3578.20 |
| dashboard | speed-index | 7 | 3152.87 | 3154.08 | 3152.31 | 3162.14 |
| dashboard | total-blocking-time | 7 | 57.00 | 58.00 | 54.00 | 60.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460117.00 | 460117.00 | 460117.00 | 460117.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 364.69 | 365.10 | 362.12 | 366.57 |
| dashboard | interactive | 7 | 3561.47 | 3562.12 | 3558.33 | 3578.20 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 82.00 | 83.00 |
| products | first-contentful-paint | 7 | 3152.42 | 3152.56 | 3151.95 | 3283.73 |
| products | largest-contentful-paint | 7 | 3726.83 | 3728.09 | 3723.20 | 3739.63 |
| products | speed-index | 7 | 3152.42 | 3152.56 | 3151.95 | 3283.73 |
| products | total-blocking-time | 7 | 73.00 | 74.00 | 70.00 | 86.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485814.00 | 485814.00 | 485814.00 | 485814.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 495.51 | 512.57 | 485.86 | 518.24 |
| products | interactive | 7 | 3726.83 | 3728.09 | 3723.20 | 3739.63 |
| category | Benchmark target to ready frame (ms) | 15 | 25.90 | 29.40 | 24.30 | 30.80 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 38.10 | 38.60 | 36.20 | 39.20 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 84.50 | 86.80 | 80.70 | 93.60 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 137.20 | 140.00 | 131.30 | 144.80 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 35.30 | 37.20 | 29.10 | 38.90 |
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
| category | keydown input delay (ms) | 15 | 0.20 | 1.80 | 0.20 | 2.30 |
| category | keydown processing (ms) | 15 | 18.60 | 19.50 | 17.80 | 21.00 |
| category | keydown presentation delay (ms) | 15 | 11.10 | 13.40 | 4.40 | 20.20 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 14 | 4.70 | 5.00 | 0.30 | 5.80 |
| category | keyup processing (ms) | 14 | 0.00 | 0.20 | 0.00 | 0.40 |
| category | keyup presentation delay (ms) | 14 | 11.30 | 11.40 | 10.20 | 15.70 |
| category | keyup duration (ms) | 14 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseout input delay (ms) | 4 | 1.05 | 1.10 | 0.80 | 1.30 |
| category | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 4 | 14.95 | 15.00 | 14.70 | 15.20 |
| category | mouseout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 4 | 1.05 | 1.10 | 0.80 | 1.30 |
| category | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 4 | 14.95 | 15.00 | 14.70 | 15.20 |
| category | mouseover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 4 | 1.05 | 1.10 | 0.80 | 1.20 |
| category | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 4 | 14.95 | 15.00 | 14.80 | 15.20 |
| category | pointerenter duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 4 | 1.05 | 1.10 | 0.80 | 1.10 |
| category | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 4 | 14.95 | 15.00 | 14.90 | 15.20 |
| category | pointerleave duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 4 | 1.00 | 1.00 | 0.80 | 1.10 |
| category | pointerout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.10 |
| category | pointerout presentation delay (ms) | 4 | 14.95 | 15.00 | 14.90 | 15.20 |
| category | pointerout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 4 | 1.05 | 1.10 | 0.80 | 1.10 |
| category | pointerover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.10 |
| category | pointerover presentation delay (ms) | 4 | 14.95 | 15.00 | 14.80 | 15.20 |
| category | pointerover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.20 | 5.30 | 4.60 | 5.60 |
| navigation | click processing (ms) | 15 | 20.00 | 20.70 | 19.30 | 21.70 |
| navigation | click presentation delay (ms) | 15 | 22.70 | 23.10 | 21.50 | 23.80 |
| navigation | click duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mousedown input delay (ms) | 15 | 4.10 | 4.20 | 3.70 | 4.70 |
| navigation | mousedown processing (ms) | 15 | 0.10 | 0.10 | 0.00 | 0.30 |
| navigation | mousedown presentation delay (ms) | 15 | 43.80 | 44.10 | 43.30 | 44.20 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseout input delay (ms) | 7 | 1.80 | 1.90 | 1.60 | 2.10 |
| navigation | mouseout processing (ms) | 7 | 0.00 | 0.20 | 0.00 | 0.20 |
| navigation | mouseout presentation delay (ms) | 7 | 46.10 | 46.20 | 45.90 | 46.30 |
| navigation | mouseout duration (ms) | 7 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseover input delay (ms) | 7 | 1.90 | 1.90 | 1.70 | 2.10 |
| navigation | mouseover processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 7 | 46.10 | 46.20 | 45.90 | 46.30 |
| navigation | mouseover duration (ms) | 7 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseup input delay (ms) | 15 | 5.10 | 5.30 | 4.60 | 5.50 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 42.80 | 43.10 | 42.40 | 43.40 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.70 | 2.70 | 2.30 | 3.00 |
| navigation | pointerdown processing (ms) | 15 | 1.50 | 1.60 | 1.20 | 1.70 |
| navigation | pointerdown presentation delay (ms) | 15 | 43.90 | 44.10 | 43.30 | 44.30 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerenter input delay (ms) | 7 | 1.80 | 1.90 | 1.60 | 2.10 |
| navigation | pointerenter processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 7 | 46.20 | 46.30 | 45.90 | 46.40 |
| navigation | pointerenter duration (ms) | 7 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerleave input delay (ms) | 7 | 1.70 | 1.70 | 1.30 | 1.90 |
| navigation | pointerleave processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 7 | 46.40 | 46.50 | 46.10 | 46.70 |
| navigation | pointerleave duration (ms) | 7 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerout input delay (ms) | 7 | 1.50 | 1.60 | 1.30 | 1.90 |
| navigation | pointerout processing (ms) | 7 | 0.10 | 0.10 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 7 | 46.40 | 46.50 | 46.10 | 46.70 |
| navigation | pointerout duration (ms) | 7 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerover input delay (ms) | 7 | 1.70 | 1.70 | 1.30 | 1.90 |
| navigation | pointerover processing (ms) | 7 | 0.20 | 0.20 | 0.00 | 0.30 |
| navigation | pointerover presentation delay (ms) | 7 | 46.20 | 46.30 | 45.90 | 46.50 |
| navigation | pointerover duration (ms) | 7 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerup input delay (ms) | 15 | 4.90 | 5.00 | 4.30 | 5.30 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.00 | 0.30 |
| navigation | pointerup presentation delay (ms) | 15 | 42.90 | 43.20 | 42.70 | 43.40 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| orders-first-page | click input delay (ms) | 15 | 5.10 | 5.30 | 4.50 | 7.00 |
| orders-first-page | click processing (ms) | 15 | 20.80 | 21.40 | 19.80 | 22.90 |
| orders-first-page | click presentation delay (ms) | 15 | 28.70 | 30.30 | 21.70 | 31.00 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.10 | 4.30 | 3.50 | 5.50 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.50 | 51.80 | 43.70 | 52.30 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseout input delay (ms) | 8 | 1.70 | 1.70 | 1.30 | 2.00 |
| orders-first-page | mouseout processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 8 | 50.35 | 54.10 | 46.30 | 54.30 |
| orders-first-page | mouseout duration (ms) | 8 | 52.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseover input delay (ms) | 8 | 1.80 | 1.90 | 1.30 | 2.00 |
| orders-first-page | mouseover processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 8 | 50.35 | 54.10 | 46.30 | 54.10 |
| orders-first-page | mouseover duration (ms) | 8 | 52.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.10 | 5.20 | 4.50 | 6.60 |
| orders-first-page | mouseup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.40 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.60 | 50.90 | 42.90 | 51.20 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.60 | 2.70 | 2.10 | 3.90 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.60 | 1.20 | 1.70 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 51.60 | 52.00 | 43.80 | 52.30 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerenter input delay (ms) | 8 | 1.65 | 1.70 | 1.30 | 1.90 |
| orders-first-page | pointerenter processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | pointerenter presentation delay (ms) | 8 | 50.40 | 54.20 | 46.30 | 54.50 |
| orders-first-page | pointerenter duration (ms) | 8 | 52.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerleave input delay (ms) | 8 | 1.35 | 1.50 | 1.10 | 1.80 |
| orders-first-page | pointerleave processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | pointerleave presentation delay (ms) | 8 | 50.55 | 54.30 | 46.60 | 54.70 |
| orders-first-page | pointerleave duration (ms) | 8 | 52.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerout input delay (ms) | 8 | 1.30 | 1.30 | 1.10 | 1.70 |
| orders-first-page | pointerout processing (ms) | 8 | 0.10 | 0.10 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 8 | 50.55 | 54.30 | 46.60 | 54.70 |
| orders-first-page | pointerout duration (ms) | 8 | 52.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerover input delay (ms) | 8 | 1.40 | 1.70 | 1.10 | 1.80 |
| orders-first-page | pointerover processing (ms) | 8 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 8 | 50.45 | 54.20 | 46.30 | 54.50 |
| orders-first-page | pointerover duration (ms) | 8 | 52.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.90 | 5.00 | 4.20 | 6.30 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.30 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 50.80 | 51.00 | 42.90 | 51.30 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.30 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.10 | 1.20 | 0.40 | 1.40 |
| search-three-keys | input processing (ms) | 15 | 5.10 | 5.50 | 3.70 | 5.90 |
| search-three-keys | input presentation delay (ms) | 15 | 12.00 | 12.10 | 10.70 | 19.50 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.40 | 2.00 | 0.20 | 2.60 |
| search-three-keys | keydown processing (ms) | 15 | 1.00 | 1.10 | 0.90 | 1.30 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.80 | 15.90 | 15.70 | 23.80 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.60 | 3.00 | 1.20 | 3.60 |
| search-three-keys | keypress processing (ms) | 15 | 7.90 | 8.30 | 7.30 | 9.00 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.50 | 10.80 | 9.20 | 18.50 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 1.70 | 2.40 | 1.20 | 4.50 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.80 | 15.00 | 14.10 | 23.70 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 39.80 | 40.00 | 31.70 | 40.00 |
| search | beforeinput duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.10 | 1.20 | 0.90 | 1.80 |
| search | input processing (ms) | 15 | 14.50 | 15.70 | 13.80 | 17.00 |
| search | input presentation delay (ms) | 15 | 16.80 | 22.90 | 15.30 | 25.20 |
| search | input duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 0.30 | 1.90 | 0.20 | 2.00 |
| search | keydown processing (ms) | 15 | 1.10 | 1.10 | 0.80 | 1.50 |
| search | keydown presentation delay (ms) | 15 | 37.30 | 38.70 | 29.00 | 38.80 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 1.70 | 2.80 | 1.20 | 3.20 |
| search | keypress processing (ms) | 15 | 22.90 | 23.60 | 22.00 | 25.80 |
| search | keypress presentation delay (ms) | 15 | 14.20 | 16.00 | 5.40 | 16.70 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | keyup input delay (ms) | 11 | 0.70 | 4.90 | 0.10 | 5.20 |
| search | keyup processing (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 11 | 15.60 | 15.70 | 10.80 | 19.10 |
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

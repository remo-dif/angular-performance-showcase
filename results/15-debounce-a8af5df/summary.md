# Measurement summary

- gitSha: a8af5df991e93db31244712d65537a7a3db2e15f
- date: 2026-12-04T11:20:10.009Z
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
| search-three-keys | 16.00 (16.00–16.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 16.00 (16.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 40.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3151.92 | 3152.36 | 3151.82 | 3153.74 |
| analytics | largest-contentful-paint | 7 | 9560.97 | 9564.62 | 9558.74 | 9565.54 |
| analytics | speed-index | 7 | 3151.92 | 3152.36 | 3151.82 | 3153.74 |
| analytics | total-blocking-time | 7 | 58.00 | 59.00 | 56.00 | 62.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1715155.00 | 1715155.00 | 1715155.00 | 1715155.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 396.05 | 400.38 | 382.06 | 401.92 |
| analytics | interactive | 7 | 9560.97 | 9564.62 | 9558.74 | 9565.54 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3152.63 | 3153.12 | 3152.38 | 3153.52 |
| dashboard | largest-contentful-paint | 7 | 3561.61 | 3570.69 | 3557.57 | 3572.04 |
| dashboard | speed-index | 7 | 3152.63 | 3153.12 | 3152.38 | 3153.52 |
| dashboard | total-blocking-time | 7 | 58.00 | 67.00 | 54.00 | 68.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460792.00 | 460792.00 | 460792.00 | 460792.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 363.01 | 375.86 | 356.30 | 392.49 |
| dashboard | interactive | 7 | 3561.61 | 3570.69 | 3557.57 | 3572.04 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 83.00 | 83.00 |
| products | first-contentful-paint | 7 | 3152.25 | 3152.73 | 3151.76 | 3153.03 |
| products | largest-contentful-paint | 7 | 3727.37 | 3728.09 | 3722.23 | 3730.64 |
| products | speed-index | 7 | 3152.25 | 3152.73 | 3151.76 | 3153.03 |
| products | total-blocking-time | 7 | 74.00 | 75.00 | 69.00 | 78.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 486489.00 | 486489.00 | 486489.00 | 486489.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 501.18 | 506.13 | 485.70 | 506.52 |
| products | interactive | 7 | 3727.37 | 3728.09 | 3722.23 | 3730.64 |
| category | Benchmark target to ready frame (ms) | 15 | 28.30 | 30.70 | 26.40 | 32.00 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 38.50 | 39.90 | 36.90 | 47.10 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 86.00 | 87.80 | 81.20 | 95.40 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 288.60 | 291.70 | 279.10 | 292.40 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 190.90 | 192.30 | 185.80 | 200.00 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-EV7SJKGY.js | Raw bytes | 1 | 416699.00 | 416699.00 | 416699.00 | 416699.00 |
| main-EV7SJKGY.js | Gzip bytes | 1 | 123210.00 | 123210.00 | 123210.00 | 123210.00 |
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
| category | keydown input delay (ms) | 15 | 0.40 | 1.60 | 0.10 | 1.70 |
| category | keydown processing (ms) | 15 | 19.50 | 19.80 | 18.20 | 20.60 |
| category | keydown presentation delay (ms) | 15 | 12.00 | 19.20 | 4.10 | 19.90 |
| category | keydown duration (ms) | 15 | 32.00 | 40.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 10 | 5.15 | 5.50 | 0.10 | 6.70 |
| category | keyup processing (ms) | 10 | 0.05 | 0.10 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 10 | 13.30 | 17.80 | 9.10 | 18.90 |
| category | keyup duration (ms) | 10 | 16.00 | 24.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 6 | 0.95 | 1.10 | 0.80 | 1.10 |
| category | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 6 | 15.05 | 15.20 | 14.90 | 15.20 |
| category | mouseout duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 6 | 1.00 | 1.10 | 0.80 | 1.10 |
| category | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 6 | 15.00 | 15.20 | 14.90 | 15.20 |
| category | mouseover duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 6 | 0.95 | 1.00 | 0.80 | 1.10 |
| category | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 6 | 15.05 | 15.20 | 14.90 | 15.20 |
| category | pointerenter duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 6 | 0.95 | 1.00 | 0.80 | 1.10 |
| category | pointerleave processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 6 | 15.05 | 15.20 | 14.90 | 15.20 |
| category | pointerleave duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 6 | 0.80 | 1.00 | 0.80 | 1.10 |
| category | pointerout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.20 |
| category | pointerout presentation delay (ms) | 6 | 15.10 | 15.20 | 14.90 | 15.20 |
| category | pointerout duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 6 | 0.95 | 1.00 | 0.80 | 1.10 |
| category | pointerover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerover presentation delay (ms) | 6 | 15.05 | 15.20 | 14.90 | 15.20 |
| category | pointerover duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.20 | 5.40 | 4.60 | 8.50 |
| navigation | click processing (ms) | 15 | 20.90 | 22.80 | 19.40 | 25.90 |
| navigation | click presentation delay (ms) | 15 | 22.30 | 23.10 | 19.60 | 26.00 |
| navigation | click duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | mousedown input delay (ms) | 15 | 4.00 | 4.40 | 3.60 | 7.00 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 44.00 | 44.30 | 43.50 | 50.10 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | mouseout input delay (ms) | 5 | 1.70 | 1.70 | 1.60 | 2.30 |
| navigation | mouseout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 5 | 46.30 | 46.30 | 45.70 | 46.40 |
| navigation | mouseout duration (ms) | 5 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseover input delay (ms) | 5 | 1.70 | 1.70 | 1.60 | 2.30 |
| navigation | mouseover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 5 | 46.30 | 46.30 | 45.70 | 46.40 |
| navigation | mouseover duration (ms) | 5 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseup input delay (ms) | 15 | 5.20 | 5.30 | 4.60 | 8.40 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 42.90 | 43.40 | 42.60 | 48.90 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.60 | 2.90 | 2.30 | 4.60 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.60 | 1.20 | 2.20 |
| navigation | pointerdown presentation delay (ms) | 15 | 44.10 | 44.30 | 43.50 | 50.10 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | pointerenter input delay (ms) | 5 | 1.70 | 1.70 | 1.60 | 2.30 |
| navigation | pointerenter processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 5 | 46.30 | 46.30 | 45.70 | 46.40 |
| navigation | pointerenter duration (ms) | 5 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerleave input delay (ms) | 5 | 1.50 | 1.60 | 1.30 | 2.10 |
| navigation | pointerleave processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | pointerleave presentation delay (ms) | 5 | 46.50 | 46.60 | 45.90 | 46.70 |
| navigation | pointerleave duration (ms) | 5 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerout input delay (ms) | 5 | 1.30 | 1.40 | 1.30 | 1.90 |
| navigation | pointerout processing (ms) | 5 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 5 | 46.50 | 46.60 | 45.90 | 46.70 |
| navigation | pointerout duration (ms) | 5 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerover input delay (ms) | 5 | 1.50 | 1.60 | 1.30 | 2.10 |
| navigation | pointerover processing (ms) | 5 | 0.20 | 0.20 | 0.10 | 0.20 |
| navigation | pointerover presentation delay (ms) | 5 | 46.30 | 46.30 | 45.70 | 46.50 |
| navigation | pointerover duration (ms) | 5 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerup input delay (ms) | 15 | 5.00 | 5.10 | 4.40 | 8.20 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.40 |
| navigation | pointerup presentation delay (ms) | 15 | 43.00 | 43.40 | 42.70 | 48.90 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| orders-first-page | click input delay (ms) | 15 | 5.30 | 5.40 | 4.70 | 5.60 |
| orders-first-page | click processing (ms) | 15 | 21.00 | 21.60 | 19.80 | 22.80 |
| orders-first-page | click presentation delay (ms) | 15 | 29.60 | 30.00 | 21.80 | 30.70 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.10 | 4.30 | 3.70 | 4.40 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.40 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.70 | 52.00 | 43.40 | 52.30 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseout input delay (ms) | 4 | 1.70 | 1.70 | 1.60 | 2.40 |
| orders-first-page | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 4 | 54.30 | 54.30 | 45.60 | 54.40 |
| orders-first-page | mouseout duration (ms) | 4 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseover input delay (ms) | 4 | 1.70 | 1.70 | 1.60 | 2.40 |
| orders-first-page | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 4 | 54.30 | 54.30 | 45.60 | 54.40 |
| orders-first-page | mouseover duration (ms) | 4 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.10 | 5.30 | 4.50 | 5.60 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.20 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.80 | 51.00 | 42.70 | 51.30 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.60 | 2.70 | 2.30 | 3.00 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.50 | 1.70 | 1.10 | 1.70 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 51.80 | 52.10 | 43.60 | 52.30 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerenter input delay (ms) | 4 | 1.70 | 1.70 | 1.60 | 2.30 |
| orders-first-page | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 4 | 54.30 | 54.30 | 45.70 | 54.40 |
| orders-first-page | pointerenter duration (ms) | 4 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerleave input delay (ms) | 4 | 1.45 | 1.50 | 1.30 | 2.10 |
| orders-first-page | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 4 | 54.60 | 54.70 | 45.90 | 54.70 |
| orders-first-page | pointerleave duration (ms) | 4 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerout input delay (ms) | 4 | 1.30 | 1.30 | 1.30 | 2.10 |
| orders-first-page | pointerout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 4 | 54.60 | 54.70 | 45.90 | 54.70 |
| orders-first-page | pointerout duration (ms) | 4 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerover input delay (ms) | 4 | 1.45 | 1.50 | 1.30 | 2.10 |
| orders-first-page | pointerover processing (ms) | 4 | 0.20 | 0.20 | 0.20 | 0.40 |
| orders-first-page | pointerover presentation delay (ms) | 4 | 54.30 | 54.30 | 45.70 | 54.40 |
| orders-first-page | pointerover duration (ms) | 4 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.80 | 5.10 | 4.50 | 5.40 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.40 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 50.90 | 51.00 | 42.70 | 51.50 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | input input delay (ms) | 15 | 0.50 | 1.10 | 0.30 | 1.60 |
| search-three-keys | input processing (ms) | 15 | 1.70 | 2.40 | 1.20 | 2.80 |
| search-three-keys | input presentation delay (ms) | 15 | 14.50 | 14.60 | 14.20 | 14.80 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.30 | 2.10 | 0.20 | 2.50 |
| search-three-keys | keydown processing (ms) | 15 | 1.10 | 1.10 | 0.80 | 1.40 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.90 | 15.90 | 15.70 | 16.00 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.70 | 3.20 | 1.20 | 3.50 |
| search-three-keys | keypress processing (ms) | 15 | 5.40 | 5.50 | 5.00 | 5.80 |
| search-three-keys | keypress presentation delay (ms) | 15 | 13.30 | 13.40 | 13.00 | 13.50 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | keyup input delay (ms) | 15 | 2.50 | 3.10 | 1.40 | 4.10 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.60 | 14.90 | 14.20 | 15.50 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search | beforeinput input delay (ms) | 12 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 12 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput presentation delay (ms) | 12 | 16.00 | 16.00 | 15.90 | 32.00 |
| search | beforeinput duration (ms) | 12 | 16.00 | 16.00 | 16.00 | 32.00 |
| search | input input delay (ms) | 7 | 1.20 | 1.30 | 1.00 | 1.50 |
| search | input processing (ms) | 7 | 2.40 | 2.70 | 2.10 | 2.80 |
| search | input presentation delay (ms) | 7 | 12.50 | 12.60 | 11.80 | 28.00 |
| search | input duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 32.00 |
| search | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.10 | 2.30 |
| search | keydown processing (ms) | 15 | 1.00 | 1.20 | 0.90 | 1.30 |
| search | keydown presentation delay (ms) | 15 | 14.60 | 14.90 | 12.50 | 38.70 |
| search | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 1.40 | 3.00 | 1.10 | 3.50 |
| search | keypress processing (ms) | 15 | 5.90 | 6.30 | 5.40 | 6.50 |
| search | keypress presentation delay (ms) | 15 | 8.50 | 9.00 | 6.60 | 32.20 |
| search | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 40.00 |
| search | keyup input delay (ms) | 11 | 2.90 | 3.20 | 2.70 | 4.10 |
| search | keyup processing (ms) | 11 | 0.00 | 0.10 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 11 | 13.10 | 13.10 | 11.90 | 28.60 |
| search | keyup duration (ms) | 11 | 16.00 | 16.00 | 16.00 | 32.00 |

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

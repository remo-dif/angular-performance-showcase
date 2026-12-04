# Measurement summary

- gitSha: 32a2a20c6eab88d5429d172bbbad46ffd3c340e5
- date: 2026-12-04T10:34:09.884Z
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
| category | 40.00 (32.00–56.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | 56.00 (48.00–80.00) | 0.00 (0.00–5.00) | 0.00 (0.00–1.00) |
| orders-first-page | 56.00 (56.00–64.00) | 0.00 (0.00–3.00) | 0.00 (0.00–1.00) |
| search-three-keys | 16.00 (16.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 56.00 |
| navigation | Slowest observed interaction (ms) | 15 | 56.00 | 64.00 | 48.00 | 80.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 48.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 68.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3154.27 | 3154.60 | 3152.07 | 3155.11 |
| analytics | largest-contentful-paint | 7 | 9565.11 | 9576.66 | 9558.98 | 9583.15 |
| analytics | speed-index | 7 | 3154.27 | 3154.60 | 3152.07 | 3155.11 |
| analytics | total-blocking-time | 7 | 62.00 | 69.00 | 54.00 | 79.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714480.00 | 1714480.00 | 1714480.00 | 1714480.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 416.76 | 425.66 | 394.38 | 448.37 |
| analytics | interactive | 7 | 9565.11 | 9576.66 | 9558.98 | 9583.15 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3153.21 | 3153.61 | 3152.11 | 3153.92 |
| dashboard | largest-contentful-paint | 7 | 3562.59 | 3564.42 | 3560.81 | 3565.21 |
| dashboard | speed-index | 7 | 3153.21 | 3153.61 | 3152.11 | 3153.92 |
| dashboard | total-blocking-time | 7 | 59.00 | 59.00 | 55.00 | 61.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460117.00 | 460117.00 | 460117.00 | 460117.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 366.37 | 372.50 | 352.70 | 377.16 |
| dashboard | interactive | 7 | 3562.59 | 3564.42 | 3560.81 | 3565.21 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 82.00 | 83.00 |
| products | first-contentful-paint | 7 | 3154.16 | 3154.41 | 3152.17 | 3281.62 |
| products | largest-contentful-paint | 7 | 3728.57 | 3732.24 | 3727.42 | 3734.13 |
| products | speed-index | 7 | 3154.16 | 3154.41 | 3152.17 | 3281.62 |
| products | total-blocking-time | 7 | 72.00 | 76.00 | 71.00 | 79.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485814.00 | 485814.00 | 485814.00 | 485814.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 503.97 | 516.54 | 490.98 | 525.82 |
| products | interactive | 7 | 3728.57 | 3732.24 | 3727.42 | 3734.13 |
| category | Benchmark target to ready frame (ms) | 15 | 32.90 | 40.10 | 27.40 | 49.10 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 45.40 | 49.00 | 40.50 | 69.50 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 5.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 100.90 | 107.70 | 90.80 | 129.10 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 3.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 142.50 | 147.60 | 134.40 | 166.60 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 37.80 | 39.00 | 30.30 | 42.50 |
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
| category | keydown input delay (ms) | 15 | 1.80 | 2.00 | 0.10 | 3.20 |
| category | keydown processing (ms) | 15 | 23.80 | 25.80 | 19.90 | 33.50 |
| category | keydown presentation delay (ms) | 15 | 11.50 | 15.90 | 6.30 | 21.80 |
| category | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 56.00 |
| category | keyup input delay (ms) | 13 | 5.90 | 6.40 | 0.40 | 8.20 |
| category | keyup processing (ms) | 13 | 0.00 | 0.10 | 0.00 | 0.30 |
| category | keyup presentation delay (ms) | 13 | 10.60 | 15.20 | 9.20 | 15.60 |
| category | keyup duration (ms) | 13 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 8 | 1.35 | 1.50 | 1.20 | 2.10 |
| category | mouseout processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 8 | 14.65 | 14.70 | 13.90 | 14.80 |
| category | mouseout duration (ms) | 8 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 8 | 1.35 | 1.50 | 1.20 | 2.50 |
| category | mouseover processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 8 | 14.65 | 14.70 | 13.50 | 14.80 |
| category | mouseover duration (ms) | 8 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 8 | 1.35 | 1.50 | 1.20 | 2.10 |
| category | pointerenter processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 8 | 14.65 | 14.70 | 13.90 | 15.00 |
| category | pointerenter duration (ms) | 8 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 8 | 1.30 | 1.40 | 0.90 | 2.10 |
| category | pointerleave processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 8 | 14.70 | 14.70 | 13.90 | 15.10 |
| category | pointerleave duration (ms) | 8 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 8 | 1.25 | 1.30 | 0.90 | 2.00 |
| category | pointerout processing (ms) | 8 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | pointerout presentation delay (ms) | 8 | 14.70 | 14.70 | 13.90 | 15.10 |
| category | pointerout duration (ms) | 8 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 8 | 1.35 | 1.50 | 0.90 | 2.10 |
| category | pointerover processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.10 |
| category | pointerover presentation delay (ms) | 8 | 14.65 | 14.70 | 13.90 | 15.00 |
| category | pointerover duration (ms) | 8 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 6.40 | 7.70 | 5.00 | 10.40 |
| navigation | click processing (ms) | 15 | 23.70 | 25.40 | 20.80 | 36.00 |
| navigation | click presentation delay (ms) | 15 | 25.50 | 28.60 | 20.40 | 35.60 |
| navigation | click duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 80.00 |
| navigation | mousedown input delay (ms) | 15 | 5.20 | 6.40 | 3.90 | 8.60 |
| navigation | mousedown processing (ms) | 15 | 0.20 | 0.30 | 0.00 | 0.30 |
| navigation | mousedown presentation delay (ms) | 15 | 50.60 | 57.20 | 43.30 | 71.40 |
| navigation | mousedown duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 80.00 |
| navigation | mouseout input delay (ms) | 3 | 2.50 | 3.70 | 2.40 | 3.70 |
| navigation | mouseout processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 3 | 53.50 | 61.60 | 52.30 | 61.60 |
| navigation | mouseout duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| navigation | mouseover input delay (ms) | 3 | 2.50 | 3.70 | 2.40 | 3.70 |
| navigation | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 3 | 53.50 | 61.60 | 52.30 | 61.60 |
| navigation | mouseover duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| navigation | mouseup input delay (ms) | 15 | 6.40 | 7.70 | 4.90 | 10.20 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 49.60 | 55.90 | 42.30 | 69.60 |
| navigation | mouseup duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 80.00 |
| navigation | pointerdown input delay (ms) | 15 | 3.60 | 4.30 | 2.70 | 5.50 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 2.20 | 1.10 | 3.10 |
| navigation | pointerdown presentation delay (ms) | 15 | 50.80 | 57.50 | 43.30 | 71.40 |
| navigation | pointerdown duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 80.00 |
| navigation | pointerenter input delay (ms) | 3 | 2.50 | 3.70 | 2.40 | 3.70 |
| navigation | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 3 | 53.50 | 61.60 | 52.30 | 61.60 |
| navigation | pointerenter duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| navigation | pointerleave input delay (ms) | 3 | 2.30 | 3.50 | 2.10 | 3.50 |
| navigation | pointerleave processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 3 | 53.70 | 61.90 | 52.50 | 61.90 |
| navigation | pointerleave duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| navigation | pointerout input delay (ms) | 3 | 2.30 | 3.50 | 2.10 | 3.50 |
| navigation | pointerout processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerout presentation delay (ms) | 3 | 53.70 | 61.90 | 52.50 | 61.90 |
| navigation | pointerout duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| navigation | pointerover input delay (ms) | 3 | 2.30 | 3.50 | 2.10 | 3.50 |
| navigation | pointerover processing (ms) | 3 | 0.20 | 0.30 | 0.20 | 0.30 |
| navigation | pointerover presentation delay (ms) | 3 | 53.50 | 61.60 | 52.30 | 61.60 |
| navigation | pointerover duration (ms) | 3 | 56.00 | 64.00 | 56.00 | 64.00 |
| navigation | pointerup input delay (ms) | 15 | 6.20 | 7.50 | 4.60 | 9.90 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 0.30 |
| navigation | pointerup presentation delay (ms) | 15 | 49.60 | 56.10 | 42.30 | 69.80 |
| navigation | pointerup duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 80.00 |
| orders-first-page | click input delay (ms) | 15 | 5.80 | 7.80 | 4.80 | 8.70 |
| orders-first-page | click processing (ms) | 15 | 24.10 | 25.90 | 21.20 | 28.20 |
| orders-first-page | click presentation delay (ms) | 15 | 28.70 | 32.00 | 21.90 | 34.00 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.50 | 6.50 | 3.90 | 7.30 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.10 | 0.00 | 0.40 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 52.10 | 58.30 | 48.70 | 59.40 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mouseout input delay (ms) | 3 | 2.10 | 3.30 | 1.90 | 3.30 |
| orders-first-page | mouseout processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 3 | 61.90 | 62.10 | 52.70 | 62.10 |
| orders-first-page | mouseout duration (ms) | 3 | 64.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mouseover input delay (ms) | 3 | 2.10 | 3.30 | 1.90 | 3.30 |
| orders-first-page | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 3 | 61.90 | 62.10 | 52.70 | 62.10 |
| orders-first-page | mouseover duration (ms) | 3 | 64.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.80 | 7.80 | 4.80 | 8.40 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 51.20 | 57.20 | 47.30 | 58.50 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 3.20 | 4.70 | 2.50 | 5.20 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.80 | 1.20 | 2.30 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 52.10 | 58.30 | 48.70 | 59.50 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerenter input delay (ms) | 3 | 2.10 | 3.30 | 1.90 | 3.30 |
| orders-first-page | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 3 | 61.90 | 62.10 | 52.70 | 62.10 |
| orders-first-page | pointerenter duration (ms) | 3 | 64.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerleave input delay (ms) | 3 | 1.90 | 3.20 | 1.70 | 3.20 |
| orders-first-page | pointerleave processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 3 | 62.10 | 62.30 | 52.90 | 62.30 |
| orders-first-page | pointerleave duration (ms) | 3 | 64.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerout input delay (ms) | 3 | 1.70 | 3.10 | 1.70 | 3.10 |
| orders-first-page | pointerout processing (ms) | 3 | 0.00 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 3 | 62.10 | 62.30 | 52.90 | 62.30 |
| orders-first-page | pointerout duration (ms) | 3 | 64.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerover input delay (ms) | 3 | 1.90 | 3.20 | 1.70 | 3.20 |
| orders-first-page | pointerover processing (ms) | 3 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 3 | 62.10 | 62.10 | 52.70 | 62.10 |
| orders-first-page | pointerover duration (ms) | 3 | 64.00 | 64.00 | 56.00 | 64.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 5.60 | 7.50 | 4.60 | 8.20 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 0.30 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 51.20 | 57.30 | 47.60 | 58.50 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 64.00 | 56.00 | 64.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 24.00 | 16.00 | 32.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 32.00 |
| search-three-keys | input input delay (ms) | 15 | 1.40 | 1.50 | 1.00 | 5.50 |
| search-three-keys | input processing (ms) | 15 | 5.70 | 6.90 | 4.60 | 10.40 |
| search-three-keys | input presentation delay (ms) | 15 | 11.50 | 12.30 | 11.10 | 16.80 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 32.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.30 | 0.60 | 0.20 | 9.10 |
| search-three-keys | keydown processing (ms) | 15 | 1.20 | 1.60 | 1.00 | 2.70 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.90 | 22.80 | 15.70 | 36.20 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 48.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.70 | 2.10 | 1.20 | 11.80 |
| search-three-keys | keypress processing (ms) | 15 | 8.80 | 10.40 | 7.60 | 18.50 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.40 | 13.90 | 9.80 | 17.70 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 48.00 |
| search-three-keys | keyup input delay (ms) | 15 | 2.30 | 2.90 | 0.20 | 6.10 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.90 | 15.90 | 13.40 | 23.80 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 40.00 | 40.00 | 31.90 | 40.00 |
| search | beforeinput duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.10 | 1.30 | 1.00 | 1.40 |
| search | input processing (ms) | 15 | 15.80 | 17.00 | 14.10 | 18.10 |
| search | input presentation delay (ms) | 15 | 16.00 | 22.70 | 12.50 | 24.20 |
| search | input duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 0.20 | 2.00 | 0.10 | 2.20 |
| search | keydown processing (ms) | 15 | 1.10 | 1.20 | 1.00 | 1.40 |
| search | keydown presentation delay (ms) | 15 | 38.50 | 38.80 | 28.70 | 46.80 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keypress input delay (ms) | 15 | 1.50 | 3.00 | 1.10 | 3.60 |
| search | keypress processing (ms) | 15 | 25.00 | 26.00 | 22.50 | 27.50 |
| search | keypress presentation delay (ms) | 15 | 13.00 | 15.60 | 5.30 | 20.60 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keyup input delay (ms) | 10 | 0.35 | 5.00 | 0.10 | 5.40 |
| search | keyup processing (ms) | 10 | 0.00 | 0.10 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 10 | 15.75 | 15.80 | 10.70 | 18.60 |
| search | keyup duration (ms) | 10 | 16.00 | 16.00 | 16.00 | 24.00 |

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

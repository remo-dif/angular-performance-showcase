# Measurement summary

- gitSha: ac258385ac42b35fa574b76ccb003e1bc5dca4a8
- date: 2026-12-21T14:55:40.671Z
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
| analytics-chart | 32.00 (16.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| category | 32.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | 24.00 (16.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 32.00 (16.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 24.00 (16.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 16.00 | 48.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 88.00 | 88.00 | 88.00 | 88.00 |
| analytics | first-contentful-paint | 7 | 2746.67 | 2747.91 | 2745.52 | 2748.24 |
| analytics | largest-contentful-paint | 7 | 3259.03 | 3259.41 | 3253.52 | 3261.24 |
| analytics | speed-index | 7 | 2746.67 | 2747.91 | 2745.52 | 2748.24 |
| analytics | total-blocking-time | 7 | 17.50 | 18.00 | 16.00 | 18.50 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 377322.00 | 377322.00 | 377322.00 | 377322.00 |
| analytics | dom-size | 7 | 39.00 | 39.00 | 39.00 | 39.00 |
| analytics | mainthread-work-breakdown | 7 | 339.34 | 359.39 | 311.53 | 360.14 |
| analytics | interactive | 7 | 3259.03 | 3259.41 | 3253.52 | 3261.24 |
| dashboard | Lighthouse performance (0-100) | 7 | 91.00 | 91.00 | 91.00 | 91.00 |
| dashboard | first-contentful-paint | 7 | 2672.47 | 2672.92 | 2669.69 | 2677.10 |
| dashboard | largest-contentful-paint | 7 | 2940.36 | 2943.11 | 2936.42 | 2945.92 |
| dashboard | speed-index | 7 | 2672.47 | 2672.92 | 2669.69 | 2677.10 |
| dashboard | total-blocking-time | 7 | 17.00 | 19.50 | 16.00 | 20.50 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 332164.00 | 332164.00 | 332164.00 | 332164.00 |
| dashboard | dom-size | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| dashboard | mainthread-work-breakdown | 7 | 348.14 | 354.96 | 322.90 | 414.48 |
| dashboard | interactive | 7 | 2940.36 | 2943.11 | 2936.42 | 2945.92 |
| products | Lighthouse performance (0-100) | 7 | 86.00 | 86.00 | 84.00 | 86.00 |
| products | first-contentful-paint | 7 | 2824.38 | 3114.88 | 2819.60 | 3147.85 |
| products | largest-contentful-paint | 7 | 3509.15 | 3571.56 | 3483.22 | 3576.38 |
| products | speed-index | 7 | 2824.38 | 3114.88 | 2819.60 | 3147.85 |
| products | total-blocking-time | 7 | 16.50 | 21.00 | 0.00 | 24.50 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 401293.00 | 401293.00 | 401293.00 | 401293.00 |
| products | dom-size | 7 | 153.00 | 153.00 | 153.00 | 153.00 |
| products | mainthread-work-breakdown | 7 | 447.97 | 460.68 | 435.88 | 465.15 |
| products | interactive | 7 | 3518.80 | 3574.11 | 3492.87 | 3577.53 |
| analytics-chart | Benchmark target to ready frame (ms) | 15 | 825.10 | 835.00 | 793.70 | 847.10 |
| analytics-chart | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Data resource transfer bytes | 15 | 45412.00 | 45412.00 | 45412.00 | 45412.00 |
| analytics-chart | Data resource encoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource decoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource duration (ms) | 15 | 389.90 | 397.20 | 386.00 | 404.30 |
| analytics-chart | Response end to ready frame (ms) | 15 | 25.70 | 29.20 | 19.40 | 34.00 |
| category | Benchmark target to ready frame (ms) | 15 | 37.80 | 39.90 | 33.30 | 41.60 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 91.40 | 96.00 | 58.40 | 104.40 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 116.60 | 117.80 | 107.00 | 130.60 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 149.80 | 152.20 | 134.50 | 161.30 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 39.20 | 43.60 | 36.30 | 48.10 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-DJVAsKa_.js | Raw bytes | 1 | 464.00 | 464.00 | 464.00 | 464.00 |
| chunk-DJVAsKa_.js | Gzip bytes | 1 | 266.00 | 266.00 | 266.00 | 266.00 |
| chunk-M-Ogxjng.js | Raw bytes | 1 | 168677.00 | 168677.00 | 168677.00 | 168677.00 |
| chunk-M-Ogxjng.js | Gzip bytes | 1 | 55634.00 | 55634.00 | 55634.00 | 55634.00 |
| main-AER3G6TL.js | Raw bytes | 1 | 149618.00 | 149618.00 | 149618.00 | 149618.00 |
| main-AER3G6TL.js | Gzip bytes | 1 | 44460.00 | 44460.00 | 44460.00 | 44460.00 |
| styles-N6NY6IZS.css | Raw bytes | 1 | 3516.00 | 3516.00 | 3516.00 | 3516.00 |
| styles-N6NY6IZS.css | Gzip bytes | 1 | 1331.00 | 1331.00 | 1331.00 | 1331.00 |

## Interaction coverage

- analytics-chart: 15/15 completed, 15 with Event Timing entries.
- category: 15/15 completed, 15 with Event Timing entries.
- navigation: 15/15 completed, 15 with Event Timing entries.
- orders-first-page: 15/15 completed, 15 with Event Timing entries.
- search-three-keys: 15/15 completed, 15 with Event Timing entries.
- search: 15/15 completed, 15 with Event Timing entries.

<details>
<summary>Per-event diagnostics</summary>

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | click input delay (ms) | 15 | 5.80 | 7.10 | 4.50 | 7.40 |
| analytics-chart | click processing (ms) | 15 | 7.30 | 7.70 | 6.80 | 11.40 |
| analytics-chart | click presentation delay (ms) | 15 | 15.40 | 18.90 | 4.30 | 26.10 |
| analytics-chart | click duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | mousedown input delay (ms) | 15 | 4.70 | 5.80 | 3.70 | 6.20 |
| analytics-chart | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.30 |
| analytics-chart | mousedown presentation delay (ms) | 15 | 25.90 | 27.20 | 12.20 | 34.90 |
| analytics-chart | mousedown duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | mouseout input delay (ms) | 3 | 2.30 | 3.90 | 1.70 | 3.90 |
| analytics-chart | mouseout processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseout presentation delay (ms) | 3 | 21.70 | 28.10 | 14.30 | 28.10 |
| analytics-chart | mouseout duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseover input delay (ms) | 3 | 2.30 | 3.90 | 1.70 | 3.90 |
| analytics-chart | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseover presentation delay (ms) | 3 | 21.70 | 28.10 | 14.30 | 28.10 |
| analytics-chart | mouseover duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseup input delay (ms) | 15 | 5.80 | 7.00 | 4.50 | 7.30 |
| analytics-chart | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseup presentation delay (ms) | 15 | 24.90 | 26.50 | 11.40 | 34.00 |
| analytics-chart | mouseup duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | pointerdown input delay (ms) | 15 | 3.70 | 4.00 | 2.30 | 4.60 |
| analytics-chart | pointerdown processing (ms) | 15 | 1.20 | 1.40 | 1.00 | 1.90 |
| analytics-chart | pointerdown presentation delay (ms) | 15 | 25.90 | 27.40 | 12.30 | 34.90 |
| analytics-chart | pointerdown duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | pointerenter input delay (ms) | 3 | 2.30 | 3.90 | 1.70 | 3.90 |
| analytics-chart | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerenter presentation delay (ms) | 3 | 21.70 | 28.10 | 14.30 | 28.10 |
| analytics-chart | pointerenter duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerleave input delay (ms) | 3 | 2.10 | 3.70 | 1.50 | 3.70 |
| analytics-chart | pointerleave processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerleave presentation delay (ms) | 3 | 21.90 | 28.30 | 14.50 | 28.30 |
| analytics-chart | pointerleave duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerout input delay (ms) | 3 | 2.00 | 3.60 | 1.50 | 3.60 |
| analytics-chart | pointerout processing (ms) | 3 | 0.10 | 0.10 | 0.00 | 0.10 |
| analytics-chart | pointerout presentation delay (ms) | 3 | 21.90 | 28.30 | 14.50 | 28.30 |
| analytics-chart | pointerout duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerover input delay (ms) | 3 | 2.10 | 3.70 | 1.50 | 3.70 |
| analytics-chart | pointerover processing (ms) | 3 | 0.20 | 0.20 | 0.20 | 0.20 |
| analytics-chart | pointerover presentation delay (ms) | 3 | 21.70 | 28.10 | 14.30 | 28.10 |
| analytics-chart | pointerover duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerup input delay (ms) | 15 | 5.50 | 6.90 | 4.30 | 7.10 |
| analytics-chart | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.30 |
| analytics-chart | pointerup presentation delay (ms) | 15 | 24.90 | 26.50 | 11.40 | 34.00 |
| analytics-chart | pointerup duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| category | keydown input delay (ms) | 15 | 1.60 | 2.00 | 0.20 | 2.10 |
| category | keydown processing (ms) | 15 | 3.10 | 3.20 | 2.80 | 4.10 |
| category | keydown presentation delay (ms) | 15 | 27.30 | 28.50 | 20.30 | 35.50 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 15 | 19.80 | 20.90 | 0.10 | 23.40 |
| category | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 15 | 19.60 | 31.50 | 10.30 | 31.90 |
| category | keyup duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | mouseout input delay (ms) | 6 | 0.35 | 0.60 | 0.20 | 1.10 |
| category | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 6 | 15.65 | 15.80 | 14.90 | 15.80 |
| category | mouseout duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 6 | 0.35 | 0.60 | 0.20 | 1.10 |
| category | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 6 | 15.65 | 15.80 | 14.90 | 15.80 |
| category | mouseover duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 6 | 0.35 | 0.60 | 0.20 | 1.10 |
| category | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 6 | 15.65 | 15.80 | 14.90 | 15.80 |
| category | pointerenter duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 6 | 0.35 | 0.60 | 0.20 | 1.10 |
| category | pointerleave processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 6 | 15.65 | 15.80 | 14.90 | 15.80 |
| category | pointerleave duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 6 | 0.30 | 0.60 | 0.20 | 1.10 |
| category | pointerout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.10 |
| category | pointerout presentation delay (ms) | 6 | 15.65 | 15.80 | 14.90 | 15.80 |
| category | pointerout duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 6 | 0.35 | 0.60 | 0.20 | 1.10 |
| category | pointerover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerover presentation delay (ms) | 6 | 15.65 | 15.80 | 14.90 | 15.80 |
| category | pointerover duration (ms) | 6 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.40 | 6.30 | 4.40 | 8.20 |
| navigation | click processing (ms) | 15 | 6.60 | 7.10 | 5.90 | 7.60 |
| navigation | click presentation delay (ms) | 15 | 11.90 | 18.60 | 4.90 | 20.50 |
| navigation | click duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| navigation | mousedown input delay (ms) | 15 | 4.20 | 5.40 | 3.60 | 7.20 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.40 |
| navigation | mousedown presentation delay (ms) | 15 | 19.90 | 26.50 | 11.80 | 27.80 |
| navigation | mousedown duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| navigation | mouseout input delay (ms) | 7 | 2.00 | 2.90 | 1.50 | 3.10 |
| navigation | mouseout processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseout presentation delay (ms) | 7 | 22.10 | 22.50 | 14.00 | 28.90 |
| navigation | mouseout duration (ms) | 7 | 24.00 | 24.00 | 16.00 | 32.00 |
| navigation | mouseover input delay (ms) | 7 | 2.00 | 2.90 | 1.50 | 3.10 |
| navigation | mouseover processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 7 | 22.10 | 22.50 | 14.00 | 28.90 |
| navigation | mouseover duration (ms) | 7 | 24.00 | 24.00 | 16.00 | 32.00 |
| navigation | mouseup input delay (ms) | 15 | 5.30 | 6.30 | 4.40 | 8.20 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 19.20 | 25.70 | 11.10 | 27.10 |
| navigation | mouseup duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.80 | 4.10 | 2.30 | 5.90 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.40 | 1.00 | 1.90 |
| navigation | pointerdown presentation delay (ms) | 15 | 20.00 | 26.50 | 11.80 | 27.80 |
| navigation | pointerdown duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| navigation | pointerenter input delay (ms) | 7 | 2.00 | 2.90 | 1.50 | 3.10 |
| navigation | pointerenter processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 7 | 22.10 | 22.50 | 14.00 | 28.90 |
| navigation | pointerenter duration (ms) | 7 | 24.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerleave input delay (ms) | 7 | 1.80 | 2.70 | 1.40 | 3.00 |
| navigation | pointerleave processing (ms) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 7 | 22.30 | 22.60 | 14.20 | 29.10 |
| navigation | pointerleave duration (ms) | 7 | 24.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerout input delay (ms) | 7 | 1.80 | 2.60 | 1.40 | 2.80 |
| navigation | pointerout processing (ms) | 7 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 7 | 22.30 | 22.60 | 14.20 | 29.20 |
| navigation | pointerout duration (ms) | 7 | 24.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerover input delay (ms) | 7 | 1.80 | 2.70 | 1.40 | 3.00 |
| navigation | pointerover processing (ms) | 7 | 0.20 | 0.20 | 0.00 | 0.20 |
| navigation | pointerover presentation delay (ms) | 7 | 22.10 | 22.50 | 14.00 | 28.90 |
| navigation | pointerover duration (ms) | 7 | 24.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerup input delay (ms) | 15 | 5.20 | 6.20 | 4.30 | 8.10 |
| navigation | pointerup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.30 |
| navigation | pointerup presentation delay (ms) | 15 | 19.20 | 25.70 | 11.10 | 27.20 |
| navigation | pointerup duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| orders-first-page | click input delay (ms) | 15 | 5.30 | 6.30 | 4.90 | 8.00 |
| orders-first-page | click processing (ms) | 15 | 6.80 | 7.80 | 6.30 | 9.40 |
| orders-first-page | click presentation delay (ms) | 15 | 18.00 | 19.20 | 4.30 | 30.60 |
| orders-first-page | click duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 48.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.20 | 5.20 | 3.80 | 6.60 |
| orders-first-page | mousedown processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.50 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 26.30 | 27.40 | 11.80 | 41.20 |
| orders-first-page | mousedown duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 48.00 |
| orders-first-page | mouseout input delay (ms) | 4 | 2.10 | 2.10 | 1.90 | 3.40 |
| orders-first-page | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 4 | 21.25 | 21.90 | 14.10 | 29.90 |
| orders-first-page | mouseout duration (ms) | 4 | 24.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | mouseover input delay (ms) | 4 | 2.10 | 2.10 | 1.90 | 3.40 |
| orders-first-page | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 4 | 21.25 | 21.90 | 14.10 | 29.90 |
| orders-first-page | mouseover duration (ms) | 4 | 24.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.30 | 6.30 | 4.80 | 7.70 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 25.50 | 26.50 | 10.90 | 40.30 |
| orders-first-page | mouseup duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 48.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 3.00 | 4.00 | 2.30 | 4.70 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.30 | 1.50 | 1.00 | 1.90 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 26.70 | 27.50 | 12.00 | 41.40 |
| orders-first-page | pointerdown duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 48.00 |
| orders-first-page | pointerenter input delay (ms) | 4 | 2.10 | 2.10 | 1.90 | 3.40 |
| orders-first-page | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 4 | 21.25 | 21.90 | 14.10 | 29.90 |
| orders-first-page | pointerenter duration (ms) | 4 | 24.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerleave input delay (ms) | 4 | 1.95 | 2.00 | 1.70 | 3.20 |
| orders-first-page | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | pointerleave presentation delay (ms) | 4 | 21.45 | 22.10 | 14.30 | 30.10 |
| orders-first-page | pointerleave duration (ms) | 4 | 24.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerout input delay (ms) | 4 | 1.80 | 1.80 | 1.70 | 3.20 |
| orders-first-page | pointerout processing (ms) | 4 | 0.05 | 0.10 | 0.00 | 0.10 |
| orders-first-page | pointerout presentation delay (ms) | 4 | 21.45 | 22.10 | 14.30 | 30.10 |
| orders-first-page | pointerout duration (ms) | 4 | 24.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerover input delay (ms) | 4 | 1.95 | 2.00 | 1.70 | 3.20 |
| orders-first-page | pointerover processing (ms) | 4 | 0.20 | 0.20 | 0.10 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 4 | 21.25 | 21.90 | 14.10 | 29.90 |
| orders-first-page | pointerover duration (ms) | 4 | 24.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 5.20 | 6.10 | 4.70 | 7.60 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.40 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 25.50 | 26.50 | 10.90 | 40.30 |
| orders-first-page | pointerup duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 48.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 24.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 24.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.20 | 1.50 | 0.50 | 2.00 |
| search-three-keys | input processing (ms) | 15 | 1.30 | 1.50 | 0.40 | 1.80 |
| search-three-keys | input presentation delay (ms) | 15 | 21.50 | 22.70 | 15.00 | 23.20 |
| search-three-keys | input duration (ms) | 15 | 24.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 1.30 | 2.00 | 0.20 | 4.20 |
| search-three-keys | keydown processing (ms) | 15 | 0.90 | 1.20 | 0.70 | 2.40 |
| search-three-keys | keydown presentation delay (ms) | 15 | 23.80 | 26.20 | 15.80 | 29.60 |
| search-three-keys | keydown duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| search-three-keys | keypress input delay (ms) | 15 | 2.40 | 3.10 | 0.90 | 5.90 |
| search-three-keys | keypress processing (ms) | 15 | 4.60 | 4.70 | 4.00 | 6.10 |
| search-three-keys | keypress presentation delay (ms) | 15 | 21.80 | 23.00 | 13.80 | 25.40 |
| search-three-keys | keypress duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| search-three-keys | keyup input delay (ms) | 15 | 0.90 | 1.10 | 0.20 | 2.60 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 1.60 |
| search-three-keys | keyup presentation delay (ms) | 15 | 23.70 | 23.80 | 15.70 | 30.90 |
| search-three-keys | keyup duration (ms) | 15 | 24.00 | 24.00 | 16.00 | 32.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.40 | 1.60 | 1.10 | 1.80 |
| search | input processing (ms) | 15 | 1.30 | 1.40 | 1.20 | 1.70 |
| search | input presentation delay (ms) | 15 | 29.40 | 37.10 | 21.10 | 37.40 |
| search | input duration (ms) | 15 | 32.00 | 40.00 | 24.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 1.80 | 2.10 | 0.10 | 2.70 |
| search | keydown processing (ms) | 15 | 0.80 | 0.90 | 0.70 | 1.10 |
| search | keydown presentation delay (ms) | 15 | 37.00 | 38.80 | 29.10 | 45.10 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keypress input delay (ms) | 15 | 2.60 | 2.90 | 0.90 | 3.80 |
| search | keypress processing (ms) | 15 | 5.10 | 5.20 | 4.80 | 6.50 |
| search | keypress presentation delay (ms) | 15 | 32.10 | 33.60 | 24.00 | 39.90 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 48.00 |
| search | keyup input delay (ms) | 15 | 20.80 | 22.40 | 0.20 | 25.60 |
| search | keyup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 15 | 11.90 | 15.20 | 3.50 | 31.80 |
| search | keyup duration (ms) | 15 | 32.00 | 40.00 | 24.00 | 40.00 |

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

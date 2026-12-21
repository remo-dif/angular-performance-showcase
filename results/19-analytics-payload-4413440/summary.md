# Measurement summary

- gitSha: 441344053b564321ab1a20d9844c53f272481edc
- date: 2026-12-21T14:36:04.160Z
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
| analytics-chart | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| category | 32.00 (24.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | 16.00 (16.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 32.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 32.00 |
| navigation | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 88.00 | 88.00 | 88.00 | 88.00 |
| analytics | first-contentful-paint | 7 | 2743.58 | 2743.77 | 2742.69 | 2744.38 |
| analytics | largest-contentful-paint | 7 | 3250.76 | 3251.43 | 3250.16 | 3252.88 |
| analytics | speed-index | 7 | 2743.58 | 2743.77 | 2742.69 | 2744.38 |
| analytics | total-blocking-time | 7 | 16.00 | 16.50 | 15.00 | 16.50 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 377300.00 | 377300.00 | 377300.00 | 377300.00 |
| analytics | dom-size | 7 | 39.00 | 39.00 | 39.00 | 39.00 |
| analytics | mainthread-work-breakdown | 7 | 327.79 | 345.57 | 302.97 | 348.94 |
| analytics | interactive | 7 | 3250.76 | 3251.43 | 3250.16 | 3252.88 |
| dashboard | Lighthouse performance (0-100) | 7 | 91.00 | 91.00 | 91.00 | 91.00 |
| dashboard | first-contentful-paint | 7 | 2668.75 | 2669.32 | 2668.37 | 2672.45 |
| dashboard | largest-contentful-paint | 7 | 2935.17 | 2936.39 | 2934.85 | 2936.43 |
| dashboard | speed-index | 7 | 2668.75 | 2669.32 | 2668.37 | 2672.45 |
| dashboard | total-blocking-time | 7 | 16.00 | 16.50 | 15.50 | 17.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 332164.00 | 332164.00 | 332164.00 | 332164.00 |
| dashboard | dom-size | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| dashboard | mainthread-work-breakdown | 7 | 349.11 | 357.28 | 315.64 | 361.61 |
| dashboard | interactive | 7 | 2935.17 | 2936.39 | 2934.85 | 2936.43 |
| products | Lighthouse performance (0-100) | 7 | 86.00 | 86.00 | 85.00 | 86.00 |
| products | first-contentful-paint | 7 | 2819.60 | 2820.50 | 2817.66 | 3103.35 |
| products | largest-contentful-paint | 7 | 3491.10 | 3501.85 | 3480.00 | 3560.56 |
| products | speed-index | 7 | 2819.60 | 2820.50 | 2817.66 | 3103.35 |
| products | total-blocking-time | 7 | 16.00 | 16.50 | 0.00 | 17.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 401293.00 | 401293.00 | 401293.00 | 401293.00 |
| products | dom-size | 7 | 153.00 | 153.00 | 153.00 | 153.00 |
| products | mainthread-work-breakdown | 7 | 436.11 | 441.96 | 431.62 | 454.77 |
| products | interactive | 7 | 3501.85 | 3511.70 | 3489.60 | 3562.91 |
| analytics-chart | Benchmark target to ready frame (ms) | 15 | 781.40 | 785.30 | 766.60 | 789.50 |
| analytics-chart | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Data resource transfer bytes | 15 | 45412.00 | 45412.00 | 45412.00 | 45412.00 |
| analytics-chart | Data resource encoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource decoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource duration (ms) | 15 | 385.70 | 390.60 | 370.80 | 396.40 |
| analytics-chart | Response end to ready frame (ms) | 15 | 21.40 | 24.10 | 19.10 | 24.70 |
| category | Benchmark target to ready frame (ms) | 15 | 35.20 | 36.70 | 30.40 | 40.70 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 83.40 | 96.70 | 69.60 | 98.50 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 105.60 | 111.20 | 99.00 | 111.80 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 135.00 | 140.30 | 130.30 | 150.80 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 37.60 | 39.30 | 34.40 | 49.10 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-DJVAsKa_.js | Raw bytes | 1 | 464.00 | 464.00 | 464.00 | 464.00 |
| chunk-DJVAsKa_.js | Gzip bytes | 1 | 266.00 | 266.00 | 266.00 | 266.00 |
| chunk-M-Ogxjng.js | Raw bytes | 1 | 168677.00 | 168677.00 | 168677.00 | 168677.00 |
| chunk-M-Ogxjng.js | Gzip bytes | 1 | 55634.00 | 55634.00 | 55634.00 | 55634.00 |
| main-2S2E43U2.js | Raw bytes | 1 | 149618.00 | 149618.00 | 149618.00 | 149618.00 |
| main-2S2E43U2.js | Gzip bytes | 1 | 44461.00 | 44461.00 | 44461.00 | 44461.00 |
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
| analytics-chart | click input delay (ms) | 15 | 4.80 | 5.10 | 4.30 | 5.20 |
| analytics-chart | click processing (ms) | 15 | 6.30 | 6.50 | 5.80 | 6.70 |
| analytics-chart | click presentation delay (ms) | 15 | 4.90 | 5.20 | 4.50 | 13.30 |
| analytics-chart | click duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | mousedown input delay (ms) | 15 | 3.90 | 4.20 | 3.40 | 4.40 |
| analytics-chart | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.30 |
| analytics-chart | mousedown presentation delay (ms) | 15 | 12.10 | 12.40 | 11.60 | 20.50 |
| analytics-chart | mousedown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | mouseout input delay (ms) | 5 | 1.80 | 1.80 | 1.70 | 2.00 |
| analytics-chart | mouseout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseout presentation delay (ms) | 5 | 14.20 | 14.30 | 14.00 | 22.20 |
| analytics-chart | mouseout duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | mouseover input delay (ms) | 5 | 1.80 | 1.80 | 1.70 | 2.00 |
| analytics-chart | mouseover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseover presentation delay (ms) | 5 | 14.20 | 14.30 | 14.00 | 22.20 |
| analytics-chart | mouseover duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | mouseup input delay (ms) | 15 | 4.70 | 5.10 | 4.30 | 5.20 |
| analytics-chart | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| analytics-chart | mouseup presentation delay (ms) | 15 | 11.30 | 11.60 | 10.80 | 19.70 |
| analytics-chart | mouseup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | pointerdown input delay (ms) | 15 | 2.50 | 2.60 | 2.20 | 2.90 |
| analytics-chart | pointerdown processing (ms) | 15 | 1.30 | 1.40 | 1.10 | 1.80 |
| analytics-chart | pointerdown presentation delay (ms) | 15 | 12.10 | 12.60 | 11.60 | 20.50 |
| analytics-chart | pointerdown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | pointerenter input delay (ms) | 5 | 1.80 | 1.80 | 1.70 | 2.00 |
| analytics-chart | pointerenter processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerenter presentation delay (ms) | 5 | 14.20 | 14.30 | 14.00 | 22.20 |
| analytics-chart | pointerenter duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | pointerleave input delay (ms) | 5 | 1.50 | 1.60 | 1.50 | 1.70 |
| analytics-chart | pointerleave processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.10 |
| analytics-chart | pointerleave presentation delay (ms) | 5 | 14.50 | 14.60 | 14.40 | 22.40 |
| analytics-chart | pointerleave duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | pointerout input delay (ms) | 5 | 1.50 | 1.60 | 1.30 | 1.60 |
| analytics-chart | pointerout processing (ms) | 5 | 0.00 | 0.10 | 0.00 | 0.20 |
| analytics-chart | pointerout presentation delay (ms) | 5 | 14.50 | 14.60 | 14.40 | 22.40 |
| analytics-chart | pointerout duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | pointerover input delay (ms) | 5 | 1.50 | 1.60 | 1.50 | 1.70 |
| analytics-chart | pointerover processing (ms) | 5 | 0.20 | 0.30 | 0.10 | 0.30 |
| analytics-chart | pointerover presentation delay (ms) | 5 | 14.30 | 14.40 | 14.00 | 22.20 |
| analytics-chart | pointerover duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 24.00 |
| analytics-chart | pointerup input delay (ms) | 15 | 4.70 | 4.90 | 4.10 | 5.10 |
| analytics-chart | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.20 |
| analytics-chart | pointerup presentation delay (ms) | 15 | 11.30 | 11.60 | 10.80 | 19.70 |
| analytics-chart | pointerup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | keydown input delay (ms) | 15 | 0.30 | 1.60 | 0.20 | 2.20 |
| category | keydown processing (ms) | 15 | 3.20 | 3.40 | 2.60 | 4.00 |
| category | keydown presentation delay (ms) | 15 | 26.90 | 27.80 | 20.20 | 28.50 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 32.00 |
| category | keyup input delay (ms) | 15 | 19.70 | 21.20 | 0.10 | 22.50 |
| category | keyup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.30 |
| category | keyup presentation delay (ms) | 15 | 10.70 | 23.60 | 3.70 | 31.70 |
| category | keyup duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |
| navigation | click input delay (ms) | 15 | 4.70 | 4.90 | 4.30 | 6.20 |
| navigation | click processing (ms) | 15 | 6.10 | 6.50 | 5.60 | 6.80 |
| navigation | click presentation delay (ms) | 15 | 5.20 | 6.00 | 3.70 | 19.70 |
| navigation | click duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | mousedown input delay (ms) | 15 | 3.80 | 4.00 | 3.30 | 5.30 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 12.20 | 12.70 | 11.10 | 26.70 |
| navigation | mousedown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | mouseout input delay (ms) | 11 | 1.90 | 2.00 | 1.50 | 3.30 |
| navigation | mouseout processing (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 11 | 14.20 | 22.00 | 14.00 | 28.70 |
| navigation | mouseout duration (ms) | 11 | 16.00 | 24.00 | 16.00 | 32.00 |
| navigation | mouseover input delay (ms) | 11 | 1.90 | 2.00 | 1.50 | 3.30 |
| navigation | mouseover processing (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 11 | 14.20 | 22.00 | 14.00 | 28.70 |
| navigation | mouseover duration (ms) | 11 | 16.00 | 24.00 | 16.00 | 32.00 |
| navigation | mouseup input delay (ms) | 15 | 4.70 | 4.90 | 4.30 | 6.20 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 11.30 | 11.70 | 10.40 | 25.80 |
| navigation | mouseup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.60 | 2.70 | 2.10 | 4.30 |
| navigation | pointerdown processing (ms) | 15 | 1.20 | 1.30 | 0.90 | 1.90 |
| navigation | pointerdown presentation delay (ms) | 15 | 12.30 | 12.70 | 11.30 | 26.70 |
| navigation | pointerdown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | pointerenter input delay (ms) | 11 | 1.80 | 1.90 | 1.50 | 3.10 |
| navigation | pointerenter processing (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 11 | 14.30 | 22.00 | 14.10 | 28.90 |
| navigation | pointerenter duration (ms) | 11 | 16.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerleave input delay (ms) | 11 | 1.60 | 1.70 | 1.40 | 3.10 |
| navigation | pointerleave processing (ms) | 11 | 0.00 | 0.10 | 0.00 | 0.10 |
| navigation | pointerleave presentation delay (ms) | 11 | 14.50 | 22.20 | 14.30 | 29.00 |
| navigation | pointerleave duration (ms) | 11 | 16.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerout input delay (ms) | 11 | 1.50 | 1.70 | 1.20 | 2.80 |
| navigation | pointerout processing (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerout presentation delay (ms) | 11 | 14.50 | 22.20 | 14.30 | 29.20 |
| navigation | pointerout duration (ms) | 11 | 16.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerover input delay (ms) | 11 | 1.60 | 1.70 | 1.40 | 3.10 |
| navigation | pointerover processing (ms) | 11 | 0.10 | 0.20 | 0.00 | 0.30 |
| navigation | pointerover presentation delay (ms) | 11 | 14.30 | 22.00 | 14.10 | 28.90 |
| navigation | pointerover duration (ms) | 11 | 16.00 | 24.00 | 16.00 | 32.00 |
| navigation | pointerup input delay (ms) | 15 | 4.50 | 4.70 | 4.10 | 6.00 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.30 |
| navigation | pointerup presentation delay (ms) | 15 | 11.50 | 11.70 | 10.40 | 25.80 |
| navigation | pointerup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | click input delay (ms) | 15 | 4.70 | 4.90 | 4.30 | 6.40 |
| orders-first-page | click processing (ms) | 15 | 6.10 | 6.40 | 5.70 | 6.90 |
| orders-first-page | click presentation delay (ms) | 15 | 5.40 | 10.90 | 4.60 | 13.50 |
| orders-first-page | click duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 3.70 | 4.00 | 3.50 | 5.20 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.40 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 12.30 | 18.80 | 11.60 | 20.30 |
| orders-first-page | mousedown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | mouseout input delay (ms) | 8 | 1.75 | 2.10 | 1.50 | 2.10 |
| orders-first-page | mouseout processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | mouseout presentation delay (ms) | 8 | 14.35 | 21.80 | 13.90 | 22.50 |
| orders-first-page | mouseout duration (ms) | 8 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | mouseover input delay (ms) | 8 | 1.80 | 2.10 | 1.50 | 2.20 |
| orders-first-page | mouseover processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 8 | 14.35 | 21.80 | 13.90 | 22.50 |
| orders-first-page | mouseover duration (ms) | 8 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 4.60 | 4.90 | 4.30 | 6.40 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 11.50 | 17.60 | 10.90 | 19.40 |
| orders-first-page | mouseup duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.50 | 2.80 | 2.30 | 4.00 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.20 | 1.20 | 1.00 | 1.50 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 12.50 | 18.80 | 11.90 | 20.50 |
| orders-first-page | pointerdown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | pointerenter input delay (ms) | 8 | 1.75 | 2.10 | 1.50 | 2.10 |
| orders-first-page | pointerenter processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 8 | 14.35 | 21.90 | 13.90 | 22.50 |
| orders-first-page | pointerenter duration (ms) | 8 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | pointerleave input delay (ms) | 8 | 1.65 | 1.90 | 1.30 | 1.90 |
| orders-first-page | pointerleave processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 8 | 14.60 | 22.10 | 14.10 | 22.70 |
| orders-first-page | pointerleave duration (ms) | 8 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | pointerout input delay (ms) | 8 | 1.50 | 1.80 | 1.30 | 1.90 |
| orders-first-page | pointerout processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | pointerout presentation delay (ms) | 8 | 14.60 | 22.10 | 14.10 | 22.70 |
| orders-first-page | pointerout duration (ms) | 8 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | pointerover input delay (ms) | 8 | 1.65 | 1.90 | 1.30 | 1.90 |
| orders-first-page | pointerover processing (ms) | 8 | 0.20 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 8 | 14.35 | 21.90 | 13.90 | 22.50 |
| orders-first-page | pointerover duration (ms) | 8 | 16.00 | 24.00 | 16.00 | 24.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.50 | 4.80 | 4.10 | 6.30 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.30 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 11.60 | 17.60 | 10.90 | 19.40 |
| orders-first-page | pointerup duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.10 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.00 | 1.20 | 0.30 | 1.50 |
| search-three-keys | input processing (ms) | 15 | 1.20 | 1.40 | 0.40 | 1.80 |
| search-three-keys | input presentation delay (ms) | 15 | 15.30 | 15.30 | 15.20 | 23.20 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.40 | 2.00 | 0.20 | 2.40 |
| search-three-keys | keydown processing (ms) | 15 | 0.80 | 0.90 | 0.80 | 1.00 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.90 | 15.90 | 15.70 | 23.70 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.40 | 2.70 | 1.00 | 3.20 |
| search-three-keys | keypress processing (ms) | 15 | 4.20 | 4.50 | 3.90 | 5.00 |
| search-three-keys | keypress presentation delay (ms) | 15 | 14.10 | 14.20 | 13.80 | 21.90 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 1.70 | 2.90 | 1.30 | 5.60 |
| search-three-keys | keyup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.50 | 14.80 | 14.10 | 22.80 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.30 | 1.40 | 1.00 | 1.50 |
| search | input processing (ms) | 15 | 1.30 | 1.40 | 1.10 | 1.80 |
| search | input presentation delay (ms) | 15 | 29.20 | 29.50 | 21.20 | 29.70 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 32.00 |
| search | keydown input delay (ms) | 15 | 1.80 | 2.00 | 0.10 | 5.80 |
| search | keydown processing (ms) | 15 | 0.80 | 0.90 | 0.80 | 1.60 |
| search | keydown presentation delay (ms) | 15 | 30.80 | 31.00 | 29.00 | 38.80 |
| search | keydown duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 2.60 | 2.80 | 1.00 | 7.40 |
| search | keypress processing (ms) | 15 | 4.60 | 4.90 | 4.40 | 5.80 |
| search | keypress presentation delay (ms) | 15 | 26.20 | 26.60 | 24.10 | 33.20 |
| search | keypress duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | keyup input delay (ms) | 15 | 20.20 | 20.70 | 0.20 | 22.70 |
| search | keyup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | keyup presentation delay (ms) | 15 | 10.80 | 19.30 | 1.30 | 23.80 |
| search | keyup duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 40.00 |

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

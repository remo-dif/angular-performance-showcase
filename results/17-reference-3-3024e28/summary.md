# Measurement summary

- gitSha: 3024e28de23874f9602013c3cb3e425a9c567b30
- date: 2026-12-21T14:22:25.518Z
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
| navigation | 16.00 (16.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 16.00 (16.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 32.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 71.00 | 71.00 | 71.00 | 71.00 |
| analytics | first-contentful-paint | 7 | 2746.52 | 2746.72 | 2745.26 | 2748.43 |
| analytics | largest-contentful-paint | 7 | 9256.79 | 9257.71 | 9252.76 | 9258.72 |
| analytics | speed-index | 7 | 2746.52 | 2746.72 | 2745.26 | 2748.43 |
| analytics | total-blocking-time | 7 | 16.50 | 17.50 | 15.50 | 18.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1586823.00 | 1586823.00 | 1586823.00 | 1586823.00 |
| analytics | dom-size | 7 | 39.00 | 39.00 | 39.00 | 39.00 |
| analytics | mainthread-work-breakdown | 7 | 388.44 | 388.72 | 365.80 | 390.51 |
| analytics | interactive | 7 | 9256.79 | 9257.71 | 9252.76 | 9258.72 |
| dashboard | Lighthouse performance (0-100) | 7 | 91.00 | 91.00 | 90.00 | 91.00 |
| dashboard | first-contentful-paint | 7 | 2672.15 | 2675.50 | 2669.92 | 2700.41 |
| dashboard | largest-contentful-paint | 7 | 2941.38 | 2942.46 | 2935.28 | 2997.69 |
| dashboard | speed-index | 7 | 2672.15 | 2675.50 | 2669.92 | 2700.41 |
| dashboard | total-blocking-time | 7 | 18.00 | 18.50 | 15.50 | 46.50 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 332164.00 | 332164.00 | 332164.00 | 332164.00 |
| dashboard | dom-size | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| dashboard | mainthread-work-breakdown | 7 | 349.91 | 391.15 | 341.96 | 447.87 |
| dashboard | interactive | 7 | 2941.38 | 2942.46 | 2935.28 | 2997.69 |
| products | Lighthouse performance (0-100) | 7 | 86.00 | 86.00 | 86.00 | 86.00 |
| products | first-contentful-paint | 7 | 2821.06 | 2821.56 | 2818.19 | 2821.81 |
| products | largest-contentful-paint | 7 | 3486.67 | 3486.97 | 3481.23 | 3495.58 |
| products | speed-index | 7 | 2821.06 | 2821.56 | 2818.19 | 2821.81 |
| products | total-blocking-time | 7 | 18.00 | 18.50 | 15.50 | 19.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 401293.00 | 401293.00 | 401293.00 | 401293.00 |
| products | dom-size | 7 | 153.00 | 153.00 | 153.00 | 153.00 |
| products | mainthread-work-breakdown | 7 | 449.10 | 452.67 | 438.82 | 455.26 |
| products | interactive | 7 | 3496.27 | 3496.57 | 3490.93 | 3506.33 |
| category | Benchmark target to ready frame (ms) | 15 | 33.30 | 37.40 | 30.90 | 41.20 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 101.80 | 104.30 | 69.70 | 109.80 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 106.70 | 110.50 | 92.90 | 116.20 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 133.70 | 135.10 | 129.20 | 145.40 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 37.70 | 38.20 | 34.80 | 40.90 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-DJVAsKa_.js | Raw bytes | 1 | 464.00 | 464.00 | 464.00 | 464.00 |
| chunk-DJVAsKa_.js | Gzip bytes | 1 | 266.00 | 266.00 | 266.00 | 266.00 |
| chunk-M-Ogxjng.js | Raw bytes | 1 | 168677.00 | 168677.00 | 168677.00 | 168677.00 |
| chunk-M-Ogxjng.js | Gzip bytes | 1 | 55634.00 | 55634.00 | 55634.00 | 55634.00 |
| main-QDUU7GFD.js | Raw bytes | 1 | 149618.00 | 149618.00 | 149618.00 | 149618.00 |
| main-QDUU7GFD.js | Gzip bytes | 1 | 44461.00 | 44461.00 | 44461.00 | 44461.00 |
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
| category | keydown input delay (ms) | 15 | 0.50 | 1.80 | 0.10 | 2.10 |
| category | keydown processing (ms) | 15 | 3.10 | 3.40 | 2.60 | 3.90 |
| category | keydown presentation delay (ms) | 15 | 27.50 | 28.60 | 20.30 | 35.00 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 15 | 19.00 | 20.20 | 0.10 | 25.40 |
| category | keyup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.40 |
| category | keyup presentation delay (ms) | 15 | 12.40 | 23.50 | 3.40 | 31.50 |
| category | keyup duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |
| category | mouseout input delay (ms) | 4 | 0.30 | 0.40 | 0.20 | 0.40 |
| category | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 4 | 15.70 | 15.80 | 15.60 | 15.80 |
| category | mouseout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 4 | 0.30 | 0.40 | 0.20 | 0.40 |
| category | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 4 | 15.70 | 15.80 | 15.60 | 15.80 |
| category | mouseover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 4 | 0.30 | 0.40 | 0.20 | 0.40 |
| category | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 4 | 15.70 | 15.80 | 15.60 | 15.80 |
| category | pointerenter duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 4 | 0.30 | 0.40 | 0.20 | 0.40 |
| category | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 4 | 15.70 | 15.80 | 15.60 | 15.80 |
| category | pointerleave duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 4 | 0.25 | 0.30 | 0.10 | 0.40 |
| category | pointerout processing (ms) | 4 | 0.05 | 0.10 | 0.00 | 0.10 |
| category | pointerout presentation delay (ms) | 4 | 15.70 | 15.80 | 15.60 | 15.80 |
| category | pointerout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 4 | 0.30 | 0.40 | 0.20 | 0.40 |
| category | pointerover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerover presentation delay (ms) | 4 | 15.70 | 15.80 | 15.60 | 15.80 |
| category | pointerover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 4.70 | 5.20 | 4.30 | 8.00 |
| navigation | click processing (ms) | 15 | 6.10 | 6.30 | 5.60 | 8.10 |
| navigation | click presentation delay (ms) | 15 | 5.30 | 5.50 | 3.90 | 19.30 |
| navigation | click duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | mousedown input delay (ms) | 15 | 3.80 | 4.10 | 3.60 | 7.00 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 12.20 | 12.30 | 10.80 | 28.00 |
| navigation | mousedown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | mouseup input delay (ms) | 15 | 4.70 | 5.20 | 4.30 | 8.00 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 11.30 | 11.60 | 10.00 | 27.40 |
| navigation | mouseup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.60 | 3.00 | 2.40 | 4.70 |
| navigation | pointerdown processing (ms) | 15 | 1.20 | 1.30 | 0.80 | 2.30 |
| navigation | pointerdown presentation delay (ms) | 15 | 12.30 | 12.40 | 10.90 | 28.20 |
| navigation | pointerdown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| navigation | pointerup input delay (ms) | 15 | 4.50 | 5.10 | 4.20 | 7.90 |
| navigation | pointerup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | pointerup presentation delay (ms) | 15 | 11.30 | 11.70 | 10.00 | 27.40 |
| navigation | pointerup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | click input delay (ms) | 15 | 4.80 | 5.00 | 4.20 | 6.20 |
| orders-first-page | click processing (ms) | 15 | 6.20 | 6.50 | 5.90 | 8.50 |
| orders-first-page | click presentation delay (ms) | 15 | 5.10 | 5.50 | 4.30 | 17.30 |
| orders-first-page | click duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 3.80 | 4.10 | 3.60 | 4.50 |
| orders-first-page | mousedown processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.30 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 12.30 | 12.40 | 11.60 | 27.20 |
| orders-first-page | mousedown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | mouseout input delay (ms) | 5 | 1.70 | 2.10 | 1.60 | 2.40 |
| orders-first-page | mouseout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | mouseout presentation delay (ms) | 5 | 14.30 | 22.30 | 13.90 | 29.60 |
| orders-first-page | mouseout duration (ms) | 5 | 16.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | mouseover input delay (ms) | 5 | 1.80 | 2.10 | 1.70 | 2.40 |
| orders-first-page | mouseover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 5 | 14.30 | 22.30 | 13.90 | 29.60 |
| orders-first-page | mouseover duration (ms) | 5 | 16.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 4.70 | 4.90 | 4.20 | 6.10 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 11.30 | 11.60 | 10.70 | 25.80 |
| orders-first-page | mouseup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.60 | 2.90 | 2.30 | 3.20 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.20 | 1.40 | 1.00 | 1.40 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 12.30 | 12.40 | 11.60 | 27.50 |
| orders-first-page | pointerdown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| orders-first-page | pointerenter input delay (ms) | 5 | 1.70 | 2.10 | 1.60 | 2.40 |
| orders-first-page | pointerenter processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 5 | 14.40 | 22.30 | 13.90 | 29.60 |
| orders-first-page | pointerenter duration (ms) | 5 | 16.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerleave input delay (ms) | 5 | 1.70 | 1.90 | 1.50 | 2.00 |
| orders-first-page | pointerleave processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 5 | 14.70 | 22.50 | 14.10 | 30.00 |
| orders-first-page | pointerleave duration (ms) | 5 | 16.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerout input delay (ms) | 5 | 1.60 | 1.70 | 1.30 | 2.00 |
| orders-first-page | pointerout processing (ms) | 5 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 5 | 14.70 | 22.50 | 14.10 | 30.00 |
| orders-first-page | pointerout duration (ms) | 5 | 16.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerover input delay (ms) | 5 | 1.70 | 1.90 | 1.50 | 2.00 |
| orders-first-page | pointerover processing (ms) | 5 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 5 | 14.40 | 22.40 | 13.90 | 29.80 |
| orders-first-page | pointerover duration (ms) | 5 | 16.00 | 24.00 | 16.00 | 32.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.50 | 4.80 | 4.10 | 6.00 |
| orders-first-page | pointerup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.30 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 11.40 | 11.60 | 10.80 | 25.90 |
| orders-first-page | pointerup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 32.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 23.90 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.10 | 1.20 | 0.20 | 1.80 |
| search-three-keys | input processing (ms) | 15 | 1.30 | 1.40 | 0.60 | 1.90 |
| search-three-keys | input presentation delay (ms) | 15 | 15.30 | 15.40 | 15.20 | 23.30 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.20 | 2.40 |
| search-three-keys | keydown processing (ms) | 15 | 0.80 | 0.80 | 0.60 | 1.00 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.90 | 23.00 | 15.70 | 23.70 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.20 | 2.70 | 0.90 | 3.20 |
| search-three-keys | keypress processing (ms) | 15 | 4.40 | 4.70 | 4.00 | 5.60 |
| search-three-keys | keypress presentation delay (ms) | 15 | 14.10 | 18.30 | 13.90 | 22.00 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 1.70 | 1.70 | 0.90 | 2.20 |
| search-three-keys | keyup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.70 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.70 | 15.20 | 14.40 | 23.60 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.50 | 0.90 | 1.90 |
| search | input processing (ms) | 15 | 1.20 | 1.30 | 1.00 | 3.00 |
| search | input presentation delay (ms) | 15 | 29.30 | 29.70 | 21.80 | 37.40 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.10 | 3.70 |
| search | keydown processing (ms) | 15 | 0.80 | 0.90 | 0.60 | 1.20 |
| search | keydown presentation delay (ms) | 15 | 31.00 | 31.10 | 27.50 | 39.00 |
| search | keydown duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 1.10 | 2.70 | 0.90 | 4.50 |
| search | keypress processing (ms) | 15 | 4.90 | 5.10 | 4.60 | 5.80 |
| search | keypress presentation delay (ms) | 15 | 26.00 | 26.30 | 22.70 | 34.30 |
| search | keypress duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | keyup input delay (ms) | 15 | 20.40 | 22.10 | 19.10 | 22.30 |
| search | keyup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 15 | 11.60 | 12.60 | 3.20 | 19.20 |
| search | keyup duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |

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

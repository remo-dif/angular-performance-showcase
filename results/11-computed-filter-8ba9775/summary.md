# Measurement summary

- gitSha: 8ba97755d48577d250d5ca136561547f5f15ea81
- date: 2026-12-04T10:43:15.664Z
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
| navigation | 56.00 (48.00–64.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 56.00 (48.00–64.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 32.00 (32.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 64.00 | 48.00 | 64.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 32.00 | 40.00 | 32.00 | 48.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 68.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3154.25 | 3154.70 | 3152.86 | 3155.30 |
| analytics | largest-contentful-paint | 7 | 9569.12 | 9578.38 | 9567.29 | 9582.58 |
| analytics | speed-index | 7 | 3154.25 | 3154.70 | 3152.86 | 3155.30 |
| analytics | total-blocking-time | 7 | 63.00 | 72.00 | 62.00 | 76.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714484.00 | 1714484.00 | 1714484.00 | 1714484.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 404.69 | 408.97 | 386.11 | 434.99 |
| analytics | interactive | 7 | 9569.12 | 9578.38 | 9567.29 | 9582.58 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3154.34 | 3155.01 | 3152.51 | 3155.15 |
| dashboard | largest-contentful-paint | 7 | 3567.51 | 3571.00 | 3559.77 | 3579.72 |
| dashboard | speed-index | 7 | 3154.34 | 3155.01 | 3152.51 | 3155.15 |
| dashboard | total-blocking-time | 7 | 61.00 | 65.00 | 56.00 | 72.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460121.00 | 460121.00 | 460121.00 | 460121.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 373.81 | 379.78 | 357.72 | 383.26 |
| dashboard | interactive | 7 | 3567.51 | 3571.00 | 3559.77 | 3579.72 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 82.00 | 83.00 |
| products | first-contentful-paint | 7 | 3154.03 | 3154.30 | 3152.40 | 3299.22 |
| products | largest-contentful-paint | 7 | 3734.36 | 3741.45 | 3728.30 | 3742.32 |
| products | speed-index | 7 | 3154.03 | 3154.30 | 3152.40 | 3299.22 |
| products | total-blocking-time | 7 | 78.00 | 85.00 | 73.00 | 86.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485818.00 | 485818.00 | 485818.00 | 485818.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 512.02 | 532.25 | 491.31 | 540.88 |
| products | interactive | 7 | 3734.36 | 3741.45 | 3728.30 | 3742.32 |
| category | Benchmark target to ready frame (ms) | 15 | 28.00 | 29.50 | 23.60 | 33.80 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 40.50 | 50.40 | 36.00 | 55.50 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 95.70 | 100.60 | 83.90 | 111.20 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 140.00 | 143.50 | 131.40 | 153.30 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 33.70 | 36.20 | 27.00 | 46.40 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-OB27JTNU.js | Raw bytes | 1 | 416028.00 | 416028.00 | 416028.00 | 416028.00 |
| main-OB27JTNU.js | Gzip bytes | 1 | 123027.00 | 123027.00 | 123027.00 | 123027.00 |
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
| category | keydown input delay (ms) | 15 | 0.30 | 1.80 | 0.10 | 2.10 |
| category | keydown processing (ms) | 15 | 18.00 | 20.20 | 16.20 | 24.60 |
| category | keydown presentation delay (ms) | 15 | 11.80 | 14.20 | 5.90 | 19.60 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 9 | 5.20 | 5.60 | 0.20 | 7.10 |
| category | keyup processing (ms) | 9 | 0.10 | 0.20 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 9 | 10.70 | 15.50 | 8.90 | 15.80 |
| category | keyup duration (ms) | 9 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseout input delay (ms) | 4 | 1.15 | 1.30 | 0.90 | 1.50 |
| category | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 4 | 14.85 | 15.00 | 14.50 | 15.10 |
| category | mouseout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 4 | 1.15 | 1.30 | 0.90 | 1.50 |
| category | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 4 | 14.85 | 15.00 | 14.50 | 15.10 |
| category | mouseover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 4 | 1.15 | 1.30 | 0.90 | 1.50 |
| category | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.20 |
| category | pointerenter presentation delay (ms) | 4 | 14.95 | 15.00 | 14.50 | 15.10 |
| category | pointerenter duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 4 | 1.05 | 1.10 | 0.70 | 1.30 |
| category | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.20 |
| category | pointerleave presentation delay (ms) | 4 | 15.05 | 15.20 | 14.70 | 15.30 |
| category | pointerleave duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 4 | 0.95 | 1.10 | 0.70 | 1.30 |
| category | pointerout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerout presentation delay (ms) | 4 | 15.05 | 15.20 | 14.70 | 15.30 |
| category | pointerout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 4 | 1.05 | 1.10 | 0.70 | 1.30 |
| category | pointerover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.20 |
| category | pointerover presentation delay (ms) | 4 | 14.95 | 15.00 | 14.50 | 15.30 |
| category | pointerover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.30 | 6.90 | 4.80 | 9.50 |
| navigation | click processing (ms) | 15 | 22.00 | 25.10 | 19.20 | 28.50 |
| navigation | click presentation delay (ms) | 15 | 23.40 | 26.30 | 21.20 | 30.50 |
| navigation | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| navigation | mousedown input delay (ms) | 15 | 4.20 | 5.70 | 3.90 | 7.70 |
| navigation | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 48.30 | 51.60 | 43.70 | 58.90 |
| navigation | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| navigation | mouseout input delay (ms) | 4 | 1.60 | 1.60 | 1.50 | 1.70 |
| navigation | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 4 | 46.40 | 46.40 | 46.30 | 46.50 |
| navigation | mouseout duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseover input delay (ms) | 4 | 1.65 | 1.70 | 1.60 | 1.80 |
| navigation | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 4 | 46.35 | 46.40 | 46.20 | 46.40 |
| navigation | mouseover duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseup input delay (ms) | 15 | 5.30 | 6.80 | 4.70 | 9.20 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| navigation | mouseup presentation delay (ms) | 15 | 46.80 | 50.60 | 42.90 | 57.80 |
| navigation | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.80 | 4.20 | 2.40 | 5.90 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.70 | 1.10 | 2.00 |
| navigation | pointerdown presentation delay (ms) | 15 | 48.30 | 51.70 | 43.80 | 59.10 |
| navigation | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| navigation | pointerenter input delay (ms) | 4 | 1.60 | 1.60 | 1.50 | 1.70 |
| navigation | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 4 | 46.40 | 46.40 | 46.30 | 46.50 |
| navigation | pointerenter duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerleave input delay (ms) | 4 | 1.45 | 1.50 | 1.30 | 1.50 |
| navigation | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 4 | 46.60 | 46.60 | 46.50 | 46.70 |
| navigation | pointerleave duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerout input delay (ms) | 4 | 1.40 | 1.40 | 1.30 | 1.50 |
| navigation | pointerout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerout presentation delay (ms) | 4 | 46.60 | 46.60 | 46.50 | 46.70 |
| navigation | pointerout duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerover input delay (ms) | 4 | 1.45 | 1.50 | 1.30 | 1.50 |
| navigation | pointerover processing (ms) | 4 | 0.20 | 0.20 | 0.10 | 0.20 |
| navigation | pointerover presentation delay (ms) | 4 | 46.40 | 46.40 | 46.30 | 46.50 |
| navigation | pointerover duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerup input delay (ms) | 15 | 5.10 | 6.70 | 4.50 | 8.70 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.40 |
| navigation | pointerup presentation delay (ms) | 15 | 46.90 | 50.60 | 42.90 | 57.90 |
| navigation | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 64.00 |
| orders-first-page | click input delay (ms) | 15 | 5.70 | 6.60 | 4.80 | 8.90 |
| orders-first-page | click processing (ms) | 15 | 22.70 | 26.60 | 19.90 | 27.90 |
| orders-first-page | click presentation delay (ms) | 15 | 28.30 | 29.50 | 23.10 | 29.90 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.70 | 5.50 | 3.60 | 7.60 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.30 | 0.00 | 0.40 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.70 | 56.40 | 43.90 | 58.70 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | mouseout input delay (ms) | 2 | 2.80 | 3.90 | 1.70 | 3.90 |
| orders-first-page | mouseout processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 2 | 53.20 | 60.10 | 46.30 | 60.10 |
| orders-first-page | mouseout duration (ms) | 2 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | mouseover input delay (ms) | 2 | 2.90 | 3.90 | 1.90 | 3.90 |
| orders-first-page | mouseover processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseover presentation delay (ms) | 2 | 53.10 | 60.10 | 46.10 | 60.10 |
| orders-first-page | mouseover duration (ms) | 2 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.70 | 6.30 | 4.70 | 8.90 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.30 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.70 | 55.10 | 43.00 | 57.60 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 3.10 | 4.10 | 2.50 | 5.30 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.60 | 1.00 | 2.70 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 52.00 | 56.40 | 44.30 | 59.00 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | pointerenter input delay (ms) | 2 | 2.75 | 3.80 | 1.70 | 3.80 |
| orders-first-page | pointerenter processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 2 | 53.25 | 60.20 | 46.30 | 60.20 |
| orders-first-page | pointerenter duration (ms) | 2 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | pointerleave input delay (ms) | 2 | 2.60 | 3.70 | 1.50 | 3.70 |
| orders-first-page | pointerleave processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 2 | 53.40 | 60.30 | 46.50 | 60.30 |
| orders-first-page | pointerleave duration (ms) | 2 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | pointerout input delay (ms) | 2 | 2.50 | 3.50 | 1.50 | 3.50 |
| orders-first-page | pointerout processing (ms) | 2 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 2 | 53.40 | 60.30 | 46.50 | 60.30 |
| orders-first-page | pointerout duration (ms) | 2 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | pointerover input delay (ms) | 2 | 2.60 | 3.70 | 1.50 | 3.70 |
| orders-first-page | pointerover processing (ms) | 2 | 0.15 | 0.20 | 0.10 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 2 | 53.25 | 60.20 | 46.30 | 60.20 |
| orders-first-page | pointerover duration (ms) | 2 | 56.00 | 64.00 | 48.00 | 64.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 5.40 | 6.10 | 4.40 | 8.60 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 0.50 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 51.00 | 55.10 | 43.00 | 57.70 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 64.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.00 | 1.20 | 0.40 | 1.60 |
| search-three-keys | input processing (ms) | 15 | 5.20 | 5.60 | 4.50 | 6.40 |
| search-three-keys | input presentation delay (ms) | 15 | 11.60 | 11.80 | 10.90 | 18.80 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.50 | 2.00 | 0.10 | 2.40 |
| search-three-keys | keydown processing (ms) | 15 | 1.00 | 1.20 | 0.90 | 1.40 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.90 | 20.50 | 15.70 | 23.70 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.70 | 3.00 | 1.10 | 3.60 |
| search-three-keys | keypress processing (ms) | 15 | 8.10 | 8.80 | 7.30 | 10.00 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.30 | 10.80 | 9.60 | 17.20 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 1.70 | 2.10 | 1.10 | 3.40 |
| search-three-keys | keyup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.60 | 14.80 | 13.60 | 22.60 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 32.00 | 31.80 | 47.80 |
| search | beforeinput duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 48.00 |
| search | input input delay (ms) | 15 | 1.10 | 1.30 | 0.90 | 1.60 |
| search | input processing (ms) | 15 | 12.60 | 12.80 | 11.90 | 17.90 |
| search | input presentation delay (ms) | 15 | 18.20 | 18.90 | 10.40 | 29.10 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 48.00 |
| search | keydown input delay (ms) | 15 | 0.40 | 2.10 | 0.10 | 2.40 |
| search | keydown processing (ms) | 15 | 1.00 | 1.20 | 0.80 | 1.20 |
| search | keydown presentation delay (ms) | 15 | 30.80 | 38.50 | 28.60 | 46.70 |
| search | keydown duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 48.00 |
| search | keypress input delay (ms) | 15 | 1.50 | 3.20 | 1.20 | 3.40 |
| search | keypress processing (ms) | 15 | 21.40 | 21.70 | 19.90 | 30.20 |
| search | keypress presentation delay (ms) | 15 | 10.40 | 16.50 | 6.20 | 18.90 |
| search | keypress duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 48.00 |
| search | keyup input delay (ms) | 5 | 0.60 | 4.70 | 0.30 | 5.30 |
| search | keyup processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | keyup presentation delay (ms) | 5 | 15.70 | 15.70 | 10.70 | 19.30 |
| search | keyup duration (ms) | 5 | 16.00 | 16.00 | 16.00 | 24.00 |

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

# Measurement summary

- gitSha: 63b93bbef6483c24e220276b71cb8e92c10a2a6b
- date: 2026-12-04T10:53:33.859Z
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
| search | 32.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 68.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3152.25 | 3152.88 | 3151.52 | 3153.18 |
| analytics | largest-contentful-paint | 7 | 9563.77 | 9564.38 | 9556.28 | 9581.45 |
| analytics | speed-index | 7 | 3152.25 | 3152.88 | 3151.52 | 3153.18 |
| analytics | total-blocking-time | 7 | 59.00 | 61.00 | 54.00 | 78.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714584.00 | 1714584.00 | 1714584.00 | 1714584.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 389.80 | 399.38 | 386.04 | 410.94 |
| analytics | interactive | 7 | 9563.77 | 9564.38 | 9556.28 | 9581.45 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3152.55 | 3152.78 | 3152.28 | 3153.48 |
| dashboard | largest-contentful-paint | 7 | 3562.23 | 3564.43 | 3560.17 | 3565.42 |
| dashboard | speed-index | 7 | 3152.55 | 3152.78 | 3152.28 | 3153.48 |
| dashboard | total-blocking-time | 7 | 58.00 | 61.00 | 56.00 | 62.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460221.00 | 460221.00 | 460221.00 | 460221.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 359.01 | 365.11 | 352.03 | 367.17 |
| dashboard | interactive | 7 | 3562.23 | 3564.43 | 3560.17 | 3565.42 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 82.00 | 83.00 |
| products | first-contentful-paint | 7 | 3152.27 | 3152.40 | 3151.79 | 3152.63 |
| products | largest-contentful-paint | 7 | 3728.37 | 3732.94 | 3723.61 | 3778.43 |
| products | speed-index | 7 | 3152.27 | 3152.40 | 3151.79 | 3152.63 |
| products | total-blocking-time | 7 | 75.00 | 79.00 | 70.00 | 125.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485918.00 | 485918.00 | 485918.00 | 485918.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 510.87 | 521.91 | 485.44 | 692.68 |
| products | interactive | 7 | 3728.37 | 3732.94 | 3723.61 | 3778.43 |
| category | Benchmark target to ready frame (ms) | 15 | 28.40 | 29.40 | 25.60 | 32.10 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 38.20 | 39.60 | 36.90 | 46.10 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 84.60 | 86.80 | 81.00 | 89.20 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 139.50 | 140.50 | 134.40 | 143.10 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 36.50 | 37.30 | 30.30 | 40.60 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-3MACEO3I.js | Raw bytes | 1 | 416128.00 | 416128.00 | 416128.00 | 416128.00 |
| main-3MACEO3I.js | Gzip bytes | 1 | 123058.00 | 123058.00 | 123058.00 | 123058.00 |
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
| category | keydown processing (ms) | 15 | 19.40 | 20.60 | 18.00 | 22.10 |
| category | keydown presentation delay (ms) | 15 | 11.30 | 12.90 | 5.00 | 19.10 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 40.00 |
| category | keyup input delay (ms) | 11 | 5.30 | 5.70 | 0.30 | 6.20 |
| category | keyup processing (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 11 | 10.70 | 11.20 | 10.20 | 17.80 |
| category | keyup duration (ms) | 11 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 2 | 1.10 | 1.10 | 1.10 | 1.10 |
| category | mouseout processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 2 | 14.90 | 14.90 | 14.90 | 14.90 |
| category | mouseout duration (ms) | 2 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 2 | 1.10 | 1.10 | 1.10 | 1.10 |
| category | mouseover processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 2 | 14.90 | 14.90 | 14.90 | 14.90 |
| category | mouseover duration (ms) | 2 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 2 | 1.10 | 1.10 | 1.10 | 1.10 |
| category | pointerenter processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 2 | 14.90 | 14.90 | 14.90 | 14.90 |
| category | pointerenter duration (ms) | 2 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 2 | 1.05 | 1.10 | 1.00 | 1.10 |
| category | pointerleave processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerleave presentation delay (ms) | 2 | 14.95 | 15.00 | 14.90 | 15.00 |
| category | pointerleave duration (ms) | 2 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 2 | 0.95 | 1.00 | 0.90 | 1.00 |
| category | pointerout processing (ms) | 2 | 0.10 | 0.20 | 0.00 | 0.20 |
| category | pointerout presentation delay (ms) | 2 | 14.95 | 15.00 | 14.90 | 15.00 |
| category | pointerout duration (ms) | 2 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 2 | 1.05 | 1.10 | 1.00 | 1.10 |
| category | pointerover processing (ms) | 2 | 0.05 | 0.10 | 0.00 | 0.10 |
| category | pointerover presentation delay (ms) | 2 | 14.90 | 14.90 | 14.90 | 14.90 |
| category | pointerover duration (ms) | 2 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 5.10 | 5.10 | 4.80 | 5.40 |
| navigation | click processing (ms) | 15 | 20.00 | 20.40 | 18.90 | 22.10 |
| navigation | click presentation delay (ms) | 15 | 22.90 | 23.40 | 20.60 | 31.30 |
| navigation | click duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | mousedown input delay (ms) | 15 | 4.00 | 4.10 | 3.70 | 4.30 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| navigation | mousedown presentation delay (ms) | 15 | 44.00 | 44.10 | 43.70 | 51.90 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | mouseout input delay (ms) | 6 | 1.70 | 1.80 | 1.60 | 2.20 |
| navigation | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | mouseout presentation delay (ms) | 6 | 46.30 | 46.30 | 45.80 | 46.40 |
| navigation | mouseout duration (ms) | 6 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseover input delay (ms) | 6 | 1.75 | 1.90 | 1.60 | 2.20 |
| navigation | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 6 | 46.25 | 46.30 | 45.80 | 46.40 |
| navigation | mouseover duration (ms) | 6 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseup input delay (ms) | 15 | 4.90 | 5.10 | 4.60 | 5.20 |
| navigation | mouseup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.30 |
| navigation | mouseup presentation delay (ms) | 15 | 43.00 | 43.10 | 42.60 | 50.90 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.50 | 2.70 | 2.20 | 2.90 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.60 | 1.10 | 1.80 |
| navigation | pointerdown presentation delay (ms) | 15 | 44.00 | 44.20 | 43.90 | 52.20 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| navigation | pointerenter input delay (ms) | 6 | 1.70 | 1.80 | 1.60 | 2.20 |
| navigation | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 6 | 46.30 | 46.40 | 45.80 | 46.40 |
| navigation | pointerenter duration (ms) | 6 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerleave input delay (ms) | 6 | 1.50 | 1.70 | 1.30 | 1.90 |
| navigation | pointerleave processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 6 | 46.50 | 46.50 | 46.10 | 46.70 |
| navigation | pointerleave duration (ms) | 6 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerout input delay (ms) | 6 | 1.40 | 1.60 | 1.30 | 1.90 |
| navigation | pointerout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 6 | 46.50 | 46.70 | 46.10 | 46.70 |
| navigation | pointerout duration (ms) | 6 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerover input delay (ms) | 6 | 1.50 | 1.70 | 1.30 | 1.90 |
| navigation | pointerover processing (ms) | 6 | 0.15 | 0.30 | 0.10 | 0.30 |
| navigation | pointerover presentation delay (ms) | 6 | 46.35 | 46.40 | 45.80 | 46.40 |
| navigation | pointerover duration (ms) | 6 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerup input delay (ms) | 15 | 4.70 | 4.90 | 4.40 | 5.10 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.30 |
| navigation | pointerup presentation delay (ms) | 15 | 43.10 | 43.10 | 42.80 | 51.10 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 56.00 |
| orders-first-page | click input delay (ms) | 15 | 5.10 | 5.50 | 4.50 | 6.00 |
| orders-first-page | click processing (ms) | 15 | 20.50 | 21.60 | 19.50 | 23.50 |
| orders-first-page | click presentation delay (ms) | 15 | 27.00 | 29.90 | 21.90 | 30.40 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 4.00 | 4.50 | 3.40 | 4.70 |
| orders-first-page | mousedown processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.30 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.00 | 51.70 | 43.80 | 52.30 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseout input delay (ms) | 6 | 1.85 | 2.10 | 1.50 | 2.20 |
| orders-first-page | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | mouseout presentation delay (ms) | 6 | 53.85 | 54.50 | 46.10 | 54.50 |
| orders-first-page | mouseout duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseover input delay (ms) | 6 | 1.85 | 2.10 | 1.50 | 2.20 |
| orders-first-page | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | mouseover presentation delay (ms) | 6 | 53.85 | 54.40 | 46.10 | 54.50 |
| orders-first-page | mouseover duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 5.00 | 5.50 | 4.40 | 6.00 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.00 | 50.70 | 42.80 | 51.60 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.50 | 2.70 | 2.20 | 3.20 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.50 | 1.10 | 2.00 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 51.30 | 51.70 | 43.90 | 52.50 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerenter input delay (ms) | 6 | 1.80 | 1.90 | 1.50 | 2.20 |
| orders-first-page | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 6 | 54.00 | 54.50 | 46.10 | 54.50 |
| orders-first-page | pointerenter duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerleave input delay (ms) | 6 | 1.65 | 1.80 | 1.30 | 2.00 |
| orders-first-page | pointerleave processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerleave presentation delay (ms) | 6 | 54.20 | 54.60 | 46.30 | 54.70 |
| orders-first-page | pointerleave duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerout input delay (ms) | 6 | 1.55 | 1.70 | 1.30 | 1.80 |
| orders-first-page | pointerout processing (ms) | 6 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders-first-page | pointerout presentation delay (ms) | 6 | 54.20 | 54.60 | 46.30 | 54.70 |
| orders-first-page | pointerout duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerover input delay (ms) | 6 | 1.65 | 1.80 | 1.30 | 2.00 |
| orders-first-page | pointerover processing (ms) | 6 | 0.20 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 6 | 54.00 | 54.50 | 46.10 | 54.50 |
| orders-first-page | pointerover duration (ms) | 6 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.80 | 5.30 | 4.10 | 5.60 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.00 | 0.40 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 50.00 | 50.70 | 42.90 | 51.60 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.20 | 1.40 | 0.40 | 1.50 |
| search-three-keys | input processing (ms) | 15 | 4.90 | 5.20 | 4.30 | 7.30 |
| search-three-keys | input presentation delay (ms) | 15 | 11.80 | 11.90 | 11.10 | 19.90 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.20 | 2.40 |
| search-three-keys | keydown processing (ms) | 15 | 1.00 | 1.00 | 0.80 | 1.20 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.90 | 15.90 | 15.70 | 23.70 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.40 | 2.90 | 1.10 | 3.60 |
| search-three-keys | keypress processing (ms) | 15 | 7.80 | 8.10 | 7.40 | 8.80 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.30 | 10.80 | 9.60 | 18.70 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 1.70 | 2.20 | 1.30 | 4.30 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.80 | 15.00 | 14.20 | 23.40 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 32.00 | 31.90 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.30 | 0.80 | 1.50 |
| search | input processing (ms) | 15 | 13.40 | 14.20 | 12.10 | 16.20 |
| search | input presentation delay (ms) | 15 | 17.50 | 18.20 | 16.30 | 23.70 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 1.80 | 2.00 | 0.10 | 2.10 |
| search | keydown processing (ms) | 15 | 1.00 | 1.10 | 0.80 | 1.30 |
| search | keydown presentation delay (ms) | 15 | 30.90 | 38.50 | 28.80 | 38.90 |
| search | keydown duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 2.80 | 2.90 | 1.10 | 3.20 |
| search | keypress processing (ms) | 15 | 22.10 | 22.90 | 20.10 | 25.50 |
| search | keypress presentation delay (ms) | 15 | 9.20 | 15.90 | 6.20 | 17.40 |
| search | keypress duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | keyup input delay (ms) | 7 | 0.50 | 5.70 | 0.10 | 5.80 |
| search | keyup processing (ms) | 7 | 0.00 | 0.20 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 7 | 15.50 | 15.70 | 10.20 | 15.70 |
| search | keyup duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 16.00 |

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

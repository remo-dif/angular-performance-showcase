# Measurement summary

- gitSha: 4520ecbed244e117d534796d51b80c4986980e8f
- date: 2026-12-04T11:13:48.863Z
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
| category | 32.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | 48.00 (48.00–48.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders-first-page | 56.00 (48.00–56.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search-three-keys | 16.00 (16.00–24.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 40.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| orders-first-page | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 24.00 | 16.00 | 24.00 |
| search | Slowest observed interaction (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 69.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3152.23 | 3152.57 | 3151.86 | 3152.65 |
| analytics | largest-contentful-paint | 7 | 9559.23 | 9564.34 | 9558.14 | 9565.74 |
| analytics | speed-index | 7 | 3152.23 | 3152.57 | 3151.86 | 3152.65 |
| analytics | total-blocking-time | 7 | 56.00 | 61.00 | 55.00 | 62.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1714614.00 | 1714614.00 | 1714614.00 | 1714614.00 |
| analytics | dom-size | 7 | 38.00 | 38.00 | 38.00 | 38.00 |
| analytics | mainthread-work-breakdown | 7 | 397.00 | 399.10 | 389.07 | 402.92 |
| analytics | interactive | 7 | 9559.23 | 9564.34 | 9558.14 | 9565.74 |
| dashboard | Lighthouse performance (0-100) | 7 | 84.00 | 84.00 | 84.00 | 84.00 |
| dashboard | first-contentful-paint | 7 | 3152.30 | 3152.40 | 3151.97 | 3153.53 |
| dashboard | largest-contentful-paint | 7 | 3560.02 | 3563.44 | 3557.95 | 3566.60 |
| dashboard | speed-index | 7 | 3152.30 | 3152.40 | 3151.97 | 3153.53 |
| dashboard | total-blocking-time | 7 | 57.00 | 60.00 | 53.00 | 63.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 460251.00 | 460251.00 | 460251.00 | 460251.00 |
| dashboard | dom-size | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| dashboard | mainthread-work-breakdown | 7 | 360.26 | 365.96 | 350.72 | 374.25 |
| dashboard | interactive | 7 | 3560.02 | 3563.44 | 3557.95 | 3566.60 |
| products | Lighthouse performance (0-100) | 7 | 83.00 | 83.00 | 83.00 | 83.00 |
| products | first-contentful-paint | 7 | 3152.22 | 3152.27 | 3151.90 | 3153.00 |
| products | largest-contentful-paint | 7 | 3725.85 | 3726.50 | 3722.21 | 3728.40 |
| products | speed-index | 7 | 3152.22 | 3152.27 | 3151.90 | 3153.00 |
| products | total-blocking-time | 7 | 72.00 | 73.00 | 69.00 | 75.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 485948.00 | 485948.00 | 485948.00 | 485948.00 |
| products | dom-size | 7 | 152.00 | 152.00 | 152.00 | 152.00 |
| products | mainthread-work-breakdown | 7 | 494.46 | 498.46 | 479.57 | 505.21 |
| products | interactive | 7 | 3725.85 | 3726.50 | 3722.21 | 3728.40 |
| category | Benchmark target to ready frame (ms) | 15 | 30.40 | 32.30 | 26.30 | 32.90 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 37.30 | 38.50 | 36.10 | 40.80 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Benchmark target to ready frame (ms) | 15 | 84.90 | 86.90 | 82.00 | 93.50 |
| orders-first-page | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 141.30 | 143.80 | 136.20 | 149.50 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 35.00 | 35.70 | 30.60 | 37.00 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-5UNBGKKR.js | Raw bytes | 1 | 416158.00 | 416158.00 | 416158.00 | 416158.00 |
| main-5UNBGKKR.js | Gzip bytes | 1 | 123065.00 | 123065.00 | 123065.00 | 123065.00 |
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
| category | keydown input delay (ms) | 15 | 1.50 | 1.80 | 0.10 | 2.30 |
| category | keydown processing (ms) | 15 | 18.90 | 19.60 | 18.40 | 20.60 |
| category | keydown presentation delay (ms) | 15 | 11.80 | 13.00 | 10.50 | 19.50 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| category | keyup input delay (ms) | 7 | 5.10 | 5.60 | 0.00 | 5.80 |
| category | keyup processing (ms) | 7 | 0.10 | 0.20 | 0.00 | 0.30 |
| category | keyup presentation delay (ms) | 7 | 11.00 | 15.80 | 10.10 | 18.40 |
| category | keyup duration (ms) | 7 | 16.00 | 16.00 | 16.00 | 24.00 |
| category | mouseout input delay (ms) | 4 | 1.35 | 1.70 | 0.90 | 2.00 |
| category | mouseout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseout presentation delay (ms) | 4 | 14.65 | 15.00 | 14.00 | 15.10 |
| category | mouseout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | mouseover input delay (ms) | 4 | 1.40 | 1.80 | 0.90 | 2.00 |
| category | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | mouseover presentation delay (ms) | 4 | 14.60 | 15.00 | 14.00 | 15.10 |
| category | mouseover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerenter input delay (ms) | 4 | 1.35 | 1.70 | 0.90 | 2.00 |
| category | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerenter presentation delay (ms) | 4 | 14.65 | 15.00 | 14.00 | 15.10 |
| category | pointerenter duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerleave input delay (ms) | 4 | 1.35 | 1.70 | 0.90 | 2.00 |
| category | pointerleave processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.10 |
| category | pointerleave presentation delay (ms) | 4 | 14.65 | 15.00 | 14.00 | 15.20 |
| category | pointerleave duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerout input delay (ms) | 4 | 1.35 | 1.70 | 0.80 | 2.00 |
| category | pointerout processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerout presentation delay (ms) | 4 | 14.65 | 15.00 | 14.00 | 15.20 |
| category | pointerout duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| category | pointerover input delay (ms) | 4 | 1.35 | 1.70 | 0.90 | 2.00 |
| category | pointerover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | pointerover presentation delay (ms) | 4 | 14.65 | 15.00 | 14.00 | 15.10 |
| category | pointerover duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| navigation | click input delay (ms) | 15 | 4.90 | 5.20 | 4.50 | 5.70 |
| navigation | click processing (ms) | 15 | 20.00 | 20.70 | 19.20 | 22.80 |
| navigation | click presentation delay (ms) | 15 | 22.80 | 23.20 | 20.30 | 24.10 |
| navigation | click duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mousedown input delay (ms) | 15 | 3.80 | 4.10 | 3.50 | 4.60 |
| navigation | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 44.00 | 44.20 | 43.30 | 44.40 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseout input delay (ms) | 2 | 1.70 | 1.90 | 1.50 | 1.90 |
| navigation | mouseout processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseout presentation delay (ms) | 2 | 46.30 | 46.50 | 46.10 | 46.50 |
| navigation | mouseout duration (ms) | 2 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseover input delay (ms) | 2 | 1.70 | 1.90 | 1.50 | 1.90 |
| navigation | mouseover processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 2 | 46.30 | 46.50 | 46.10 | 46.50 |
| navigation | mouseover duration (ms) | 2 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseup input delay (ms) | 15 | 4.90 | 5.20 | 4.50 | 5.70 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 43.10 | 43.10 | 42.30 | 43.50 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerdown input delay (ms) | 15 | 2.50 | 2.80 | 2.20 | 3.00 |
| navigation | pointerdown processing (ms) | 15 | 1.40 | 1.50 | 1.20 | 1.60 |
| navigation | pointerdown presentation delay (ms) | 15 | 44.20 | 44.30 | 43.40 | 44.50 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerenter input delay (ms) | 2 | 1.70 | 1.90 | 1.50 | 1.90 |
| navigation | pointerenter processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 2 | 46.30 | 46.50 | 46.10 | 46.50 |
| navigation | pointerenter duration (ms) | 2 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerleave input delay (ms) | 2 | 1.50 | 1.70 | 1.30 | 1.70 |
| navigation | pointerleave processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerleave presentation delay (ms) | 2 | 46.50 | 46.70 | 46.30 | 46.70 |
| navigation | pointerleave duration (ms) | 2 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerout input delay (ms) | 2 | 1.40 | 1.70 | 1.10 | 1.70 |
| navigation | pointerout processing (ms) | 2 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | pointerout presentation delay (ms) | 2 | 46.50 | 46.70 | 46.30 | 46.70 |
| navigation | pointerout duration (ms) | 2 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerover input delay (ms) | 2 | 1.50 | 1.70 | 1.30 | 1.70 |
| navigation | pointerover processing (ms) | 2 | 0.15 | 0.20 | 0.10 | 0.20 |
| navigation | pointerover presentation delay (ms) | 2 | 46.35 | 46.60 | 46.10 | 46.60 |
| navigation | pointerover duration (ms) | 2 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerup input delay (ms) | 15 | 4.70 | 4.90 | 4.30 | 5.50 |
| navigation | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 0.30 |
| navigation | pointerup presentation delay (ms) | 15 | 43.10 | 43.30 | 42.30 | 43.50 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 48.00 | 48.00 | 48.00 |
| orders-first-page | click input delay (ms) | 15 | 5.00 | 5.20 | 4.70 | 7.40 |
| orders-first-page | click processing (ms) | 15 | 21.00 | 21.80 | 20.00 | 23.20 |
| orders-first-page | click presentation delay (ms) | 15 | 27.90 | 29.80 | 21.80 | 30.60 |
| orders-first-page | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mousedown input delay (ms) | 15 | 3.90 | 4.20 | 3.70 | 6.40 |
| orders-first-page | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders-first-page | mousedown presentation delay (ms) | 15 | 51.50 | 51.90 | 43.60 | 52.20 |
| orders-first-page | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseout input delay (ms) | 9 | 1.50 | 1.70 | 1.40 | 3.90 |
| orders-first-page | mouseout processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | mouseout presentation delay (ms) | 9 | 52.10 | 54.30 | 46.50 | 54.40 |
| orders-first-page | mouseout duration (ms) | 9 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseover input delay (ms) | 9 | 1.70 | 1.70 | 1.40 | 3.90 |
| orders-first-page | mouseover processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.20 |
| orders-first-page | mouseover presentation delay (ms) | 9 | 51.90 | 54.30 | 46.30 | 54.40 |
| orders-first-page | mouseover duration (ms) | 9 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | mouseup input delay (ms) | 15 | 4.90 | 5.10 | 4.60 | 7.30 |
| orders-first-page | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| orders-first-page | mouseup presentation delay (ms) | 15 | 50.70 | 51.10 | 42.70 | 51.20 |
| orders-first-page | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerdown input delay (ms) | 15 | 2.50 | 2.50 | 2.20 | 4.80 |
| orders-first-page | pointerdown processing (ms) | 15 | 1.40 | 1.70 | 1.20 | 2.20 |
| orders-first-page | pointerdown presentation delay (ms) | 15 | 51.70 | 52.10 | 43.60 | 52.30 |
| orders-first-page | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerenter input delay (ms) | 9 | 1.50 | 1.70 | 1.40 | 3.90 |
| orders-first-page | pointerenter processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-first-page | pointerenter presentation delay (ms) | 9 | 52.10 | 54.30 | 46.50 | 54.50 |
| orders-first-page | pointerenter duration (ms) | 9 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerleave input delay (ms) | 9 | 1.40 | 1.70 | 1.20 | 3.90 |
| orders-first-page | pointerleave processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.30 |
| orders-first-page | pointerleave presentation delay (ms) | 9 | 52.20 | 54.50 | 46.60 | 54.70 |
| orders-first-page | pointerleave duration (ms) | 9 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerout input delay (ms) | 9 | 1.40 | 1.50 | 1.20 | 3.80 |
| orders-first-page | pointerout processing (ms) | 9 | 0.00 | 0.00 | 0.00 | 0.10 |
| orders-first-page | pointerout presentation delay (ms) | 9 | 52.20 | 54.50 | 46.60 | 54.70 |
| orders-first-page | pointerout duration (ms) | 9 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerover input delay (ms) | 9 | 1.40 | 1.70 | 1.20 | 3.90 |
| orders-first-page | pointerover processing (ms) | 9 | 0.20 | 0.20 | 0.00 | 0.20 |
| orders-first-page | pointerover presentation delay (ms) | 9 | 52.10 | 54.30 | 46.50 | 54.50 |
| orders-first-page | pointerover duration (ms) | 9 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders-first-page | pointerup input delay (ms) | 15 | 4.70 | 4.90 | 4.20 | 7.10 |
| orders-first-page | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.00 | 0.40 |
| orders-first-page | pointerup presentation delay (ms) | 15 | 50.70 | 51.10 | 42.70 | 51.30 |
| orders-first-page | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | input input delay (ms) | 15 | 1.20 | 1.40 | 0.20 | 2.30 |
| search-three-keys | input processing (ms) | 15 | 5.10 | 5.30 | 4.30 | 6.50 |
| search-three-keys | input presentation delay (ms) | 15 | 11.50 | 11.90 | 10.60 | 19.60 |
| search-three-keys | input duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.70 | 2.10 | 0.20 | 2.60 |
| search-three-keys | keydown processing (ms) | 15 | 1.00 | 1.10 | 0.80 | 1.20 |
| search-three-keys | keydown presentation delay (ms) | 15 | 15.80 | 16.00 | 15.70 | 23.90 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keypress input delay (ms) | 15 | 1.70 | 2.90 | 1.20 | 3.40 |
| search-three-keys | keypress processing (ms) | 15 | 8.10 | 8.30 | 7.50 | 9.30 |
| search-three-keys | keypress presentation delay (ms) | 15 | 10.30 | 11.00 | 9.40 | 18.40 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search-three-keys | keyup input delay (ms) | 15 | 1.80 | 4.30 | 1.40 | 5.70 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 14.80 | 15.00 | 14.00 | 22.50 |
| search-three-keys | keyup duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 24.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput presentation delay (ms) | 15 | 40.00 | 40.00 | 31.90 | 40.00 |
| search | beforeinput duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.30 | 1.00 | 1.50 |
| search | input processing (ms) | 15 | 13.80 | 14.80 | 11.40 | 15.40 |
| search | input presentation delay (ms) | 15 | 17.60 | 23.90 | 9.00 | 26.20 |
| search | input duration (ms) | 15 | 32.00 | 40.00 | 24.00 | 40.00 |
| search | keydown input delay (ms) | 15 | 0.30 | 2.00 | 0.20 | 2.50 |
| search | keydown processing (ms) | 15 | 1.00 | 1.20 | 0.80 | 1.60 |
| search | keydown presentation delay (ms) | 15 | 37.00 | 38.50 | 28.30 | 38.80 |
| search | keydown duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 1.60 | 3.00 | 1.20 | 3.90 |
| search | keypress processing (ms) | 15 | 21.90 | 22.80 | 19.80 | 24.30 |
| search | keypress presentation delay (ms) | 15 | 14.60 | 15.80 | 7.30 | 16.60 |
| search | keypress duration (ms) | 15 | 40.00 | 40.00 | 32.00 | 40.00 |
| search | keyup input delay (ms) | 10 | 0.30 | 0.60 | 0.10 | 5.90 |
| search | keyup processing (ms) | 10 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 10 | 15.70 | 15.90 | 10.10 | 19.40 |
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

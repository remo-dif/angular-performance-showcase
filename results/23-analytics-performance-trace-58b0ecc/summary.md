# Measurement summary

- gitSha: 58b0eccb3df3107b5e0ae2bd24c2ee1d0b76fc9d
- date: 2026-12-21T15:25:59.687Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- interactionOnly: analytics-chart
- performanceTracing: true

Lighthouse timing audits are in milliseconds. Total byte weight is in bytes, DOM size is an element count, and CLS is unitless.
Simulated Lighthouse throttling is near-deterministic under comparable conditions.
p75 uses nearest rank. Event rows use the largest observed value per event name and metric in each repetition. Missing entries do not count as zero.

Benchmark target-to-frame timing ends at the timestamp captured inside the next animation-frame callback after the readiness selector matches. This callback timestamp is recorded before the browser paints that frame. For search and category, readiness validates the product-count text, not visible product-row identity.

## Interaction comparison

Each repetition contributes the maximum observed duration among entries with a nonzero interactionId. This lab metric is not field INP.

| Scenario | Largest Event Timing duration (ms), median (min–max) | Action-window blocking (ms), median (min–max) | Long-task count, median (min–max) |
| --- | ---: | ---: | ---: |
| analytics-chart | 24.00 (24.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Slowest observed interaction (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Benchmark target to ready frame (ms) | 15 | 815.10 | 836.20 | 807.10 | 848.60 |
| analytics-chart | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Data resource transfer bytes | 15 | 45412.00 | 45412.00 | 45412.00 | 45412.00 |
| analytics-chart | Data resource encoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource decoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource duration (ms) | 15 | 393.90 | 395.70 | 388.00 | 411.40 |
| analytics-chart | Response end to ready frame (ms) | 15 | 25.60 | 29.20 | 24.00 | 31.80 |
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

<details>
<summary>Per-event diagnostics</summary>

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | click input delay (ms) | 15 | 6.60 | 6.90 | 5.50 | 9.30 |
| analytics-chart | click processing (ms) | 15 | 10.60 | 11.20 | 9.20 | 13.10 |
| analytics-chart | click presentation delay (ms) | 15 | 8.70 | 14.20 | 6.50 | 16.90 |
| analytics-chart | click duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |
| analytics-chart | mousedown input delay (ms) | 15 | 4.80 | 5.50 | 4.00 | 6.70 |
| analytics-chart | mousedown processing (ms) | 15 | 0.20 | 0.30 | 0.10 | 1.00 |
| analytics-chart | mousedown presentation delay (ms) | 15 | 19.40 | 26.40 | 18.80 | 27.80 |
| analytics-chart | mousedown duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |
| analytics-chart | mouseout input delay (ms) | 8 | 2.10 | 2.10 | 1.90 | 2.30 |
| analytics-chart | mouseout processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.20 |
| analytics-chart | mouseout presentation delay (ms) | 8 | 21.90 | 21.90 | 21.80 | 29.90 |
| analytics-chart | mouseout duration (ms) | 8 | 24.00 | 24.00 | 24.00 | 32.00 |
| analytics-chart | mouseover input delay (ms) | 8 | 2.10 | 2.20 | 2.10 | 2.30 |
| analytics-chart | mouseover processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.10 |
| analytics-chart | mouseover presentation delay (ms) | 8 | 21.90 | 21.90 | 21.80 | 29.70 |
| analytics-chart | mouseover duration (ms) | 8 | 24.00 | 24.00 | 24.00 | 32.00 |
| analytics-chart | mouseup input delay (ms) | 15 | 6.60 | 6.90 | 5.50 | 9.00 |
| analytics-chart | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.30 |
| analytics-chart | mouseup presentation delay (ms) | 15 | 18.00 | 25.10 | 17.20 | 26.50 |
| analytics-chart | mouseup duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |
| analytics-chart | pointerdown input delay (ms) | 15 | 3.30 | 3.40 | 2.60 | 4.00 |
| analytics-chart | pointerdown processing (ms) | 15 | 1.60 | 2.20 | 1.30 | 2.60 |
| analytics-chart | pointerdown presentation delay (ms) | 15 | 19.50 | 26.50 | 19.10 | 28.00 |
| analytics-chart | pointerdown duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |
| analytics-chart | pointerenter input delay (ms) | 8 | 2.10 | 2.10 | 1.90 | 2.20 |
| analytics-chart | pointerenter processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.20 |
| analytics-chart | pointerenter presentation delay (ms) | 8 | 21.90 | 22.10 | 21.80 | 29.90 |
| analytics-chart | pointerenter duration (ms) | 8 | 24.00 | 24.00 | 24.00 | 32.00 |
| analytics-chart | pointerleave input delay (ms) | 8 | 1.90 | 1.90 | 1.70 | 2.20 |
| analytics-chart | pointerleave processing (ms) | 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerleave presentation delay (ms) | 8 | 22.15 | 22.30 | 21.90 | 30.20 |
| analytics-chart | pointerleave duration (ms) | 8 | 24.00 | 24.00 | 24.00 | 32.00 |
| analytics-chart | pointerout input delay (ms) | 8 | 1.80 | 1.90 | 1.60 | 2.00 |
| analytics-chart | pointerout processing (ms) | 8 | 0.00 | 0.10 | 0.00 | 0.30 |
| analytics-chart | pointerout presentation delay (ms) | 8 | 22.15 | 22.30 | 21.90 | 30.20 |
| analytics-chart | pointerout duration (ms) | 8 | 24.00 | 24.00 | 24.00 | 32.00 |
| analytics-chart | pointerover input delay (ms) | 8 | 1.90 | 1.90 | 1.70 | 2.20 |
| analytics-chart | pointerover processing (ms) | 8 | 0.15 | 0.20 | 0.00 | 0.30 |
| analytics-chart | pointerover presentation delay (ms) | 8 | 22.00 | 22.20 | 21.80 | 29.90 |
| analytics-chart | pointerover duration (ms) | 8 | 24.00 | 24.00 | 24.00 | 32.00 |
| analytics-chart | pointerup input delay (ms) | 15 | 5.90 | 6.50 | 5.20 | 8.60 |
| analytics-chart | pointerup processing (ms) | 15 | 0.40 | 0.50 | 0.20 | 2.80 |
| analytics-chart | pointerup presentation delay (ms) | 15 | 18.20 | 25.20 | 17.20 | 26.50 |
| analytics-chart | pointerup duration (ms) | 15 | 24.00 | 32.00 | 24.00 | 32.00 |

</details>

## LCP element selectors


## Lighthouse configuration

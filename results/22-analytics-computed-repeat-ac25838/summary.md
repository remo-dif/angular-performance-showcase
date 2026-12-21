# Measurement summary

- gitSha: ac258385ac42b35fa574b76ccb003e1bc5dca4a8
- date: 2026-12-21T15:02:02.072Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- interactionOnly: analytics-chart

Lighthouse timing audits are in milliseconds. Total byte weight is in bytes, DOM size is an element count, and CLS is unitless.
Simulated Lighthouse throttling is near-deterministic under comparable conditions.
p75 uses nearest rank. Event rows use the largest observed value per event name and metric in each repetition. Missing entries do not count as zero.

Benchmark target-to-frame timing ends at the timestamp captured inside the next animation-frame callback after the readiness selector matches. This callback timestamp is recorded before the browser paints that frame. For search and category, readiness validates the product-count text, not visible product-row identity.

## Interaction comparison

Each repetition contributes the maximum observed duration among entries with a nonzero interactionId. This lab metric is not field INP.

| Scenario | Largest Event Timing duration (ms), median (min–max) | Action-window blocking (ms), median (min–max) | Long-task count, median (min–max) |
| --- | ---: | ---: | ---: |
| analytics-chart | 24.00 (16.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Slowest observed interaction (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Benchmark target to ready frame (ms) | 15 | 811.90 | 818.80 | 794.20 | 844.60 |
| analytics-chart | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Data resource transfer bytes | 15 | 45412.00 | 45412.00 | 45412.00 | 45412.00 |
| analytics-chart | Data resource encoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource decoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource duration (ms) | 15 | 391.90 | 394.00 | 372.80 | 401.70 |
| analytics-chart | Response end to ready frame (ms) | 15 | 25.60 | 26.40 | 19.20 | 33.00 |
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
| analytics-chart | click input delay (ms) | 15 | 5.40 | 6.00 | 4.30 | 7.40 |
| analytics-chart | click processing (ms) | 15 | 7.40 | 8.00 | 6.30 | 10.00 |
| analytics-chart | click presentation delay (ms) | 15 | 12.70 | 19.20 | 4.80 | 19.50 |
| analytics-chart | click duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mousedown input delay (ms) | 15 | 4.30 | 5.20 | 3.70 | 6.50 |
| analytics-chart | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.30 |
| analytics-chart | mousedown presentation delay (ms) | 15 | 20.20 | 27.30 | 12.10 | 27.90 |
| analytics-chart | mousedown duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseout input delay (ms) | 5 | 2.40 | 3.40 | 2.00 | 4.30 |
| analytics-chart | mouseout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseout presentation delay (ms) | 5 | 20.60 | 29.60 | 14.00 | 29.90 |
| analytics-chart | mouseout duration (ms) | 5 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseover input delay (ms) | 5 | 2.40 | 3.40 | 2.00 | 4.30 |
| analytics-chart | mouseover processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseover presentation delay (ms) | 5 | 20.60 | 29.60 | 14.00 | 29.90 |
| analytics-chart | mouseover duration (ms) | 5 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseup input delay (ms) | 15 | 5.20 | 6.00 | 4.30 | 7.40 |
| analytics-chart | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| analytics-chart | mouseup presentation delay (ms) | 15 | 19.40 | 26.60 | 11.30 | 27.30 |
| analytics-chart | mouseup duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerdown input delay (ms) | 15 | 3.20 | 3.80 | 2.60 | 5.10 |
| analytics-chart | pointerdown processing (ms) | 15 | 1.10 | 1.40 | 1.00 | 2.20 |
| analytics-chart | pointerdown presentation delay (ms) | 15 | 20.30 | 27.60 | 12.20 | 28.00 |
| analytics-chart | pointerdown duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerenter input delay (ms) | 5 | 2.40 | 3.40 | 2.00 | 4.30 |
| analytics-chart | pointerenter processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerenter presentation delay (ms) | 5 | 20.60 | 29.60 | 14.00 | 29.90 |
| analytics-chart | pointerenter duration (ms) | 5 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerleave input delay (ms) | 5 | 2.20 | 3.20 | 1.70 | 4.10 |
| analytics-chart | pointerleave processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerleave presentation delay (ms) | 5 | 20.80 | 29.80 | 14.30 | 30.10 |
| analytics-chart | pointerleave duration (ms) | 5 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerout input delay (ms) | 5 | 2.20 | 3.20 | 1.70 | 4.00 |
| analytics-chart | pointerout processing (ms) | 5 | 0.00 | 0.00 | 0.00 | 0.10 |
| analytics-chart | pointerout presentation delay (ms) | 5 | 20.80 | 29.80 | 14.30 | 30.10 |
| analytics-chart | pointerout duration (ms) | 5 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerover input delay (ms) | 5 | 2.20 | 3.20 | 1.70 | 4.10 |
| analytics-chart | pointerover processing (ms) | 5 | 0.20 | 0.20 | 0.10 | 0.30 |
| analytics-chart | pointerover presentation delay (ms) | 5 | 20.60 | 29.60 | 14.00 | 29.90 |
| analytics-chart | pointerover duration (ms) | 5 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerup input delay (ms) | 15 | 5.10 | 5.80 | 4.10 | 7.40 |
| analytics-chart | pointerup processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.30 |
| analytics-chart | pointerup presentation delay (ms) | 15 | 19.40 | 26.60 | 11.30 | 27.30 |
| analytics-chart | pointerup duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |

</details>

## LCP element selectors


## Lighthouse configuration

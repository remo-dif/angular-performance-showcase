# Measurement summary

- gitSha: 6f9c6cd5e2155f15fe57eeb35e2d1fc7b5ef7eeb
- date: 2026-12-21T15:01:09.258Z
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
| analytics-chart | 32.00 (16.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | Benchmark target to ready frame (ms) | 15 | 821.00 | 830.30 | 791.80 | 864.00 |
| analytics-chart | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Data resource transfer bytes | 15 | 45412.00 | 45412.00 | 45412.00 | 45412.00 |
| analytics-chart | Data resource encoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource decoded bytes | 15 | 45112.00 | 45112.00 | 45112.00 | 45112.00 |
| analytics-chart | Data resource duration (ms) | 15 | 390.70 | 393.60 | 376.10 | 403.60 |
| analytics-chart | Response end to ready frame (ms) | 15 | 28.40 | 30.20 | 20.10 | 38.50 |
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

<details>
<summary>Per-event diagnostics</summary>

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | click input delay (ms) | 15 | 5.40 | 6.30 | 4.70 | 7.00 |
| analytics-chart | click processing (ms) | 15 | 7.20 | 7.70 | 6.70 | 9.90 |
| analytics-chart | click presentation delay (ms) | 15 | 16.50 | 18.90 | 4.60 | 23.30 |
| analytics-chart | click duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | mousedown input delay (ms) | 15 | 4.60 | 5.40 | 3.50 | 5.80 |
| analytics-chart | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.40 |
| analytics-chart | mousedown presentation delay (ms) | 15 | 26.20 | 27.30 | 12.10 | 34.00 |
| analytics-chart | mousedown duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | mouseout input delay (ms) | 3 | 1.90 | 2.10 | 1.80 | 2.10 |
| analytics-chart | mouseout processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseout presentation delay (ms) | 3 | 22.20 | 29.90 | 14.10 | 29.90 |
| analytics-chart | mouseout duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseover input delay (ms) | 3 | 1.90 | 2.10 | 1.80 | 2.10 |
| analytics-chart | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseover presentation delay (ms) | 3 | 22.20 | 29.90 | 14.10 | 29.90 |
| analytics-chart | mouseover duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseup input delay (ms) | 15 | 5.40 | 6.30 | 4.60 | 7.00 |
| analytics-chart | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| analytics-chart | mouseup presentation delay (ms) | 15 | 25.10 | 26.60 | 11.30 | 33.00 |
| analytics-chart | mouseup duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | pointerdown input delay (ms) | 15 | 3.40 | 4.00 | 2.40 | 4.30 |
| analytics-chart | pointerdown processing (ms) | 15 | 1.20 | 1.60 | 1.00 | 1.80 |
| analytics-chart | pointerdown presentation delay (ms) | 15 | 26.20 | 27.40 | 12.10 | 34.20 |
| analytics-chart | pointerdown duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |
| analytics-chart | pointerenter input delay (ms) | 3 | 1.90 | 2.10 | 1.80 | 2.10 |
| analytics-chart | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerenter presentation delay (ms) | 3 | 22.20 | 29.90 | 14.10 | 29.90 |
| analytics-chart | pointerenter duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerleave input delay (ms) | 3 | 1.70 | 1.90 | 1.60 | 1.90 |
| analytics-chart | pointerleave processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerleave presentation delay (ms) | 3 | 22.40 | 30.10 | 14.30 | 30.10 |
| analytics-chart | pointerleave duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerout input delay (ms) | 3 | 1.50 | 1.80 | 1.50 | 1.80 |
| analytics-chart | pointerout processing (ms) | 3 | 0.10 | 0.20 | 0.00 | 0.20 |
| analytics-chart | pointerout presentation delay (ms) | 3 | 22.50 | 30.10 | 14.30 | 30.10 |
| analytics-chart | pointerout duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerover input delay (ms) | 3 | 1.70 | 1.90 | 1.60 | 1.90 |
| analytics-chart | pointerover processing (ms) | 3 | 0.20 | 0.20 | 0.20 | 0.20 |
| analytics-chart | pointerover presentation delay (ms) | 3 | 22.20 | 29.90 | 14.10 | 29.90 |
| analytics-chart | pointerover duration (ms) | 3 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerup input delay (ms) | 15 | 5.40 | 6.10 | 4.20 | 6.70 |
| analytics-chart | pointerup processing (ms) | 15 | 0.20 | 0.30 | 0.00 | 0.40 |
| analytics-chart | pointerup presentation delay (ms) | 15 | 25.10 | 26.60 | 11.30 | 33.00 |
| analytics-chart | pointerup duration (ms) | 15 | 32.00 | 32.00 | 16.00 | 40.00 |

</details>

## LCP element selectors


## Lighthouse configuration

# Measurement summary

- gitSha: f7251f392303e3f84a1852bfcaefec17fc6825ca
- date: 2026-12-21T14:31:54.280Z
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
| analytics-chart | Benchmark target to ready frame (ms) | 15 | 6731.50 | 6744.90 | 6700.20 | 6763.30 |
| analytics-chart | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | Data resource transfer bytes | 15 | 1254934.00 | 1254934.00 | 1254934.00 | 1254934.00 |
| analytics-chart | Data resource encoded bytes | 15 | 1254634.00 | 1254634.00 | 1254634.00 | 1254634.00 |
| analytics-chart | Data resource decoded bytes | 15 | 1254634.00 | 1254634.00 | 1254634.00 | 1254634.00 |
| analytics-chart | Data resource duration (ms) | 15 | 6295.50 | 6300.70 | 6277.30 | 6315.80 |
| analytics-chart | Response end to ready frame (ms) | 15 | 55.00 | 71.90 | 41.50 | 100.30 |
| chunk-DJVAsKa_.js | Raw bytes | 1 | 464.00 | 464.00 | 464.00 | 464.00 |
| chunk-DJVAsKa_.js | Gzip bytes | 1 | 266.00 | 266.00 | 266.00 | 266.00 |
| chunk-M-Ogxjng.js | Raw bytes | 1 | 168677.00 | 168677.00 | 168677.00 | 168677.00 |
| chunk-M-Ogxjng.js | Gzip bytes | 1 | 55634.00 | 55634.00 | 55634.00 | 55634.00 |
| main-QDUU7GFD.js | Raw bytes | 1 | 149618.00 | 149618.00 | 149618.00 | 149618.00 |
| main-QDUU7GFD.js | Gzip bytes | 1 | 44461.00 | 44461.00 | 44461.00 | 44461.00 |
| styles-N6NY6IZS.css | Raw bytes | 1 | 3516.00 | 3516.00 | 3516.00 | 3516.00 |
| styles-N6NY6IZS.css | Gzip bytes | 1 | 1331.00 | 1331.00 | 1331.00 | 1331.00 |

## Interaction coverage

- analytics-chart: 15/15 completed, 15 with Event Timing entries.

<details>
<summary>Per-event diagnostics</summary>

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-chart | click input delay (ms) | 15 | 5.30 | 7.50 | 4.20 | 9.80 |
| analytics-chart | click processing (ms) | 15 | 7.20 | 7.80 | 6.20 | 8.30 |
| analytics-chart | click presentation delay (ms) | 15 | 11.10 | 15.90 | 4.50 | 19.20 |
| analytics-chart | click duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mousedown input delay (ms) | 15 | 4.20 | 6.30 | 3.60 | 8.90 |
| analytics-chart | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.20 |
| analytics-chart | mousedown presentation delay (ms) | 15 | 19.70 | 24.90 | 11.70 | 27.80 |
| analytics-chart | mousedown duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseout input delay (ms) | 6 | 2.70 | 3.50 | 1.80 | 3.50 |
| analytics-chart | mouseout processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.10 |
| analytics-chart | mouseout presentation delay (ms) | 6 | 21.30 | 28.50 | 14.10 | 28.50 |
| analytics-chart | mouseout duration (ms) | 6 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseover input delay (ms) | 6 | 2.80 | 3.50 | 1.90 | 3.50 |
| analytics-chart | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | mouseover presentation delay (ms) | 6 | 21.20 | 28.50 | 14.10 | 28.50 |
| analytics-chart | mouseover duration (ms) | 6 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | mouseup input delay (ms) | 15 | 5.20 | 7.50 | 4.20 | 9.80 |
| analytics-chart | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| analytics-chart | mouseup presentation delay (ms) | 15 | 18.70 | 23.90 | 10.90 | 26.90 |
| analytics-chart | mouseup duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerdown input delay (ms) | 15 | 2.90 | 4.50 | 2.40 | 7.50 |
| analytics-chart | pointerdown processing (ms) | 15 | 1.30 | 1.70 | 1.00 | 2.00 |
| analytics-chart | pointerdown presentation delay (ms) | 15 | 19.80 | 24.90 | 11.90 | 27.80 |
| analytics-chart | pointerdown duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerenter input delay (ms) | 6 | 2.70 | 3.50 | 1.80 | 3.50 |
| analytics-chart | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerenter presentation delay (ms) | 6 | 21.30 | 28.50 | 14.10 | 28.50 |
| analytics-chart | pointerenter duration (ms) | 6 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerleave input delay (ms) | 6 | 2.50 | 3.30 | 1.70 | 3.30 |
| analytics-chart | pointerleave processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-chart | pointerleave presentation delay (ms) | 6 | 21.50 | 28.70 | 14.30 | 28.70 |
| analytics-chart | pointerleave duration (ms) | 6 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerout input delay (ms) | 6 | 2.45 | 3.20 | 1.60 | 3.30 |
| analytics-chart | pointerout processing (ms) | 6 | 0.05 | 0.10 | 0.00 | 0.10 |
| analytics-chart | pointerout presentation delay (ms) | 6 | 21.50 | 28.70 | 14.30 | 28.70 |
| analytics-chart | pointerout duration (ms) | 6 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerover input delay (ms) | 6 | 2.50 | 3.30 | 1.70 | 3.30 |
| analytics-chart | pointerover processing (ms) | 6 | 0.20 | 0.20 | 0.10 | 0.20 |
| analytics-chart | pointerover presentation delay (ms) | 6 | 21.30 | 28.50 | 14.10 | 28.50 |
| analytics-chart | pointerover duration (ms) | 6 | 24.00 | 32.00 | 16.00 | 32.00 |
| analytics-chart | pointerup input delay (ms) | 15 | 5.00 | 7.30 | 4.10 | 9.70 |
| analytics-chart | pointerup processing (ms) | 15 | 0.20 | 0.20 | 0.10 | 0.30 |
| analytics-chart | pointerup presentation delay (ms) | 15 | 18.80 | 23.90 | 10.90 | 26.90 |
| analytics-chart | pointerup duration (ms) | 15 | 24.00 | 32.00 | 16.00 | 32.00 |

</details>

## LCP element selectors


## Lighthouse configuration

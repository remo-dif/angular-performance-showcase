# Measurement summary

- gitSha: 97bd2e088f5b4d64e0f7663d7332ecfe55af64bb
- date: 2026-12-03T13:22:35.026Z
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
| category | 432.00 (384.00–576.00) | 321.00 (282.00–482.00) | 2.00 (2.00–2.00) |
| navigation | 304.00 (264.00–328.00) | 241.00 (193.00–259.00) | 1.00 (1.00–2.00) |
| orders | 408.00 (272.00–480.00) | 3960.00 (2746.00–4756.00) | 4.00 (3.00–5.00) |
| search-three-keys | 48.00 (40.00–64.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 720.00 (632.00–1376.00) | 641.00 (525.00–1288.00) | 2.00 (2.00–2.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 432.00 | 480.00 | 384.00 | 576.00 |
| navigation | Slowest observed interaction (ms) | 15 | 304.00 | 320.00 | 264.00 | 328.00 |
| orders | Slowest observed interaction (ms) | 15 | 408.00 | 440.00 | 272.00 | 480.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 48.00 | 56.00 | 40.00 | 64.00 |
| search | Slowest observed interaction (ms) | 15 | 720.00 | 856.00 | 632.00 | 1376.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 70.00 | 70.00 | 70.00 | 70.00 |
| analytics | first-contentful-paint | 7 | 2854.11 | 2855.06 | 2852.08 | 2855.49 |
| analytics | largest-contentful-paint | 7 | 9273.78 | 9274.59 | 9263.12 | 9310.23 |
| analytics | speed-index | 7 | 2854.11 | 2855.06 | 2852.08 | 2855.49 |
| analytics | total-blocking-time | 7 | 67.00 | 69.00 | 60.00 | 102.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1640573.00 | 1640573.00 | 1640573.00 | 1640573.00 |
| analytics | dom-size | 7 | 41.00 | 41.00 | 41.00 | 41.00 |
| analytics | mainthread-work-breakdown | 7 | 446.82 | 461.60 | 433.08 | 530.21 |
| analytics | interactive | 7 | 9273.78 | 9274.59 | 9263.12 | 9310.23 |
| dashboard | Lighthouse performance (0-100) | 7 | 89.00 | 90.00 | 89.00 | 90.00 |
| dashboard | first-contentful-paint | 7 | 2854.19 | 2856.19 | 2852.45 | 2856.62 |
| dashboard | largest-contentful-paint | 7 | 3004.19 | 3006.19 | 3002.45 | 3006.62 |
| dashboard | speed-index | 7 | 2854.19 | 2856.19 | 2852.45 | 2856.62 |
| dashboard | total-blocking-time | 7 | 27.00 | 36.00 | 23.00 | 57.50 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 385708.00 | 385708.00 | 385708.00 | 385708.00 |
| dashboard | dom-size | 7 | 42.00 | 42.00 | 42.00 | 42.00 |
| dashboard | mainthread-work-breakdown | 7 | 370.68 | 428.24 | 361.82 | 511.22 |
| dashboard | interactive | 7 | 3062.19 | 3070.45 | 3056.99 | 3103.69 |
| products | Lighthouse performance (0-100) | 7 | 59.00 | 60.00 | 58.00 | 60.00 |
| products | first-contentful-paint | 7 | 2853.58 | 3008.70 | 2852.90 | 3032.57 |
| products | largest-contentful-paint | 7 | 23329.58 | 23335.05 | 23324.48 | 23360.35 |
| products | speed-index | 7 | 3397.70 | 3438.42 | 3258.29 | 3452.31 |
| products | total-blocking-time | 7 | 414.00 | 436.00 | 393.00 | 442.50 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 12966564.00 | 12966564.00 | 12966564.00 | 12966564.00 |
| products | dom-size | 7 | 75054.00 | 75054.00 | 75054.00 | 75054.00 |
| products | mainthread-work-breakdown | 7 | 2964.27 | 3086.50 | 2861.53 | 3100.14 |
| products | interactive | 7 | 24957.20 | 24962.55 | 24952.60 | 24987.85 |
| category | Benchmark target to ready frame (ms) | 15 | 424.70 | 476.50 | 385.00 | 584.60 |
| category | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| category | Action-window blocking (ms) | 15 | 321.00 | 374.00 | 282.00 | 482.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 300.60 | 313.60 | 263.30 | 324.70 |
| navigation | Long task count | 15 | 1.00 | 1.00 | 1.00 | 2.00 |
| navigation | Action-window blocking (ms) | 15 | 241.00 | 255.00 | 193.00 | 259.00 |
| orders | Benchmark target to ready frame (ms) | 15 | 4257.30 | 4612.50 | 2936.90 | 4964.70 |
| orders | Long task count | 15 | 4.00 | 4.00 | 3.00 | 5.00 |
| orders | Action-window blocking (ms) | 15 | 3960.00 | 4183.00 | 2746.00 | 4756.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 176.60 | 179.40 | 156.40 | 199.00 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 761.90 | 870.30 | 647.90 | 1391.60 |
| search | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| search | Action-window blocking (ms) | 15 | 641.00 | 767.00 | 525.00 | 1288.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-4A6IKNPM.js | Raw bytes | 1 | 342183.00 | 342183.00 | 342183.00 | 342183.00 |
| main-4A6IKNPM.js | Gzip bytes | 1 | 100971.00 | 100971.00 | 100971.00 | 100971.00 |
| polyfills-7R4CRVNH.js | Raw bytes | 1 | 34585.00 | 34585.00 | 34585.00 | 34585.00 |
| polyfills-7R4CRVNH.js | Gzip bytes | 1 | 12463.00 | 12463.00 | 12463.00 | 12463.00 |
| styles-YOMLMXHH.css | Raw bytes | 1 | 3450.00 | 3450.00 | 3450.00 | 3450.00 |
| styles-YOMLMXHH.css | Gzip bytes | 1 | 1295.00 | 1295.00 | 1295.00 | 1295.00 |

## Interaction coverage

- category: 15/15 completed, 15 with Event Timing entries.
- navigation: 15/15 completed, 15 with Event Timing entries.
- orders: 15/15 completed, 15 with Event Timing entries.
- search-three-keys: 15/15 completed, 15 with Event Timing entries.
- search: 15/15 completed, 15 with Event Timing entries.

<details>
<summary>Per-event diagnostics</summary>

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | keydown input delay (ms) | 15 | 0.50 | 0.60 | 0.50 | 1.20 |
| category | keydown processing (ms) | 15 | 357.40 | 395.30 | 321.30 | 485.90 |
| category | keydown presentation delay (ms) | 15 | 74.10 | 83.70 | 56.90 | 115.20 |
| category | keydown duration (ms) | 15 | 432.00 | 480.00 | 384.00 | 576.00 |
| category | keyup input delay (ms) | 15 | 61.70 | 69.90 | 0.20 | 96.40 |
| category | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 15 | 7.80 | 71.70 | 1.70 | 111.30 |
| category | keyup duration (ms) | 15 | 72.00 | 80.00 | 64.00 | 112.00 |
| navigation | click input delay (ms) | 15 | 118.10 | 124.70 | 90.70 | 135.30 |
| navigation | click processing (ms) | 15 | 168.80 | 179.30 | 156.40 | 184.40 |
| navigation | click presentation delay (ms) | 15 | 18.90 | 22.10 | 15.20 | 25.50 |
| navigation | click duration (ms) | 15 | 304.00 | 320.00 | 264.00 | 328.00 |
| navigation | mousedown input delay (ms) | 15 | 84.30 | 89.10 | 67.90 | 98.80 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 222.00 | 234.20 | 196.10 | 243.70 |
| navigation | mousedown duration (ms) | 15 | 304.00 | 320.00 | 264.00 | 328.00 |
| navigation | mouseover input delay (ms) | 3 | 18.40 | 18.70 | 14.80 | 18.70 |
| navigation | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 3 | 285.30 | 285.60 | 257.20 | 285.60 |
| navigation | mouseover duration (ms) | 3 | 304.00 | 304.00 | 272.00 | 304.00 |
| navigation | mouseup input delay (ms) | 15 | 118.10 | 124.70 | 90.70 | 135.10 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | mouseup presentation delay (ms) | 15 | 190.00 | 198.30 | 173.30 | 209.90 |
| navigation | mouseup duration (ms) | 15 | 304.00 | 320.00 | 264.00 | 328.00 |
| navigation | pointerdown input delay (ms) | 15 | 49.10 | 52.70 | 42.40 | 61.60 |
| navigation | pointerdown processing (ms) | 15 | 32.20 | 37.60 | 25.30 | 41.90 |
| navigation | pointerdown presentation delay (ms) | 15 | 222.20 | 234.20 | 196.30 | 243.80 |
| navigation | pointerdown duration (ms) | 15 | 304.00 | 320.00 | 264.00 | 328.00 |
| navigation | pointerenter input delay (ms) | 3 | 18.40 | 18.70 | 14.80 | 18.70 |
| navigation | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 3 | 285.30 | 285.60 | 257.30 | 285.60 |
| navigation | pointerenter duration (ms) | 3 | 304.00 | 304.00 | 272.00 | 304.00 |
| navigation | pointerover input delay (ms) | 3 | 18.20 | 18.60 | 14.50 | 18.60 |
| navigation | pointerover processing (ms) | 3 | 0.20 | 0.20 | 0.10 | 0.20 |
| navigation | pointerover presentation delay (ms) | 3 | 285.30 | 285.60 | 257.30 | 285.60 |
| navigation | pointerover duration (ms) | 3 | 304.00 | 304.00 | 272.00 | 304.00 |
| navigation | pointerup input delay (ms) | 15 | 117.80 | 124.10 | 90.30 | 134.60 |
| navigation | pointerup processing (ms) | 15 | 0.40 | 0.50 | 0.30 | 0.60 |
| navigation | pointerup presentation delay (ms) | 15 | 190.00 | 198.30 | 173.30 | 209.90 |
| navigation | pointerup duration (ms) | 15 | 304.00 | 320.00 | 264.00 | 328.00 |
| orders | click input delay (ms) | 15 | 147.30 | 178.10 | 98.40 | 206.30 |
| orders | click processing (ms) | 15 | 211.40 | 228.00 | 148.90 | 272.20 |
| orders | click presentation delay (ms) | 15 | 25.10 | 29.70 | 19.10 | 40.70 |
| orders | click duration (ms) | 15 | 408.00 | 440.00 | 272.00 | 480.00 |
| orders | mousedown input delay (ms) | 15 | 104.10 | 127.80 | 70.80 | 159.40 |
| orders | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.80 |
| orders | mousedown presentation delay (ms) | 15 | 271.70 | 296.40 | 48.20 | 344.20 |
| orders | mousedown duration (ms) | 15 | 376.00 | 432.00 | 176.00 | 456.00 |
| orders | mouseover input delay (ms) | 2 | 31.50 | 40.10 | 22.90 | 40.10 |
| orders | mouseover processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | mouseover presentation delay (ms) | 2 | 364.50 | 383.90 | 345.10 | 383.90 |
| orders | mouseover duration (ms) | 2 | 396.00 | 424.00 | 368.00 | 424.00 |
| orders | mouseup input delay (ms) | 15 | 147.30 | 178.10 | 98.40 | 206.20 |
| orders | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| orders | mouseup presentation delay (ms) | 15 | 241.10 | 266.00 | 173.60 | 304.10 |
| orders | mouseup duration (ms) | 15 | 408.00 | 440.00 | 272.00 | 480.00 |
| orders | pointerdown input delay (ms) | 15 | 62.60 | 64.80 | 42.70 | 108.70 |
| orders | pointerdown processing (ms) | 15 | 44.30 | 49.10 | 27.90 | 63.80 |
| orders | pointerdown presentation delay (ms) | 15 | 271.90 | 296.60 | 48.20 | 344.40 |
| orders | pointerdown duration (ms) | 15 | 376.00 | 432.00 | 176.00 | 456.00 |
| orders | pointerenter input delay (ms) | 2 | 31.50 | 40.10 | 22.90 | 40.10 |
| orders | pointerenter processing (ms) | 2 | 0.05 | 0.10 | 0.00 | 0.10 |
| orders | pointerenter presentation delay (ms) | 2 | 364.65 | 383.90 | 345.40 | 383.90 |
| orders | pointerenter duration (ms) | 2 | 396.00 | 424.00 | 368.00 | 424.00 |
| orders | pointerover input delay (ms) | 2 | 30.85 | 39.90 | 21.80 | 39.90 |
| orders | pointerover processing (ms) | 2 | 0.50 | 0.80 | 0.20 | 0.80 |
| orders | pointerover presentation delay (ms) | 2 | 364.65 | 383.90 | 345.40 | 383.90 |
| orders | pointerover duration (ms) | 2 | 396.00 | 424.00 | 368.00 | 424.00 |
| orders | pointerup input delay (ms) | 15 | 146.20 | 177.50 | 97.80 | 205.80 |
| orders | pointerup processing (ms) | 15 | 0.40 | 0.60 | 0.30 | 1.30 |
| orders | pointerup presentation delay (ms) | 15 | 241.10 | 266.00 | 173.60 | 304.20 |
| orders | pointerup duration (ms) | 15 | 408.00 | 440.00 | 272.00 | 480.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 40.00 | 48.00 | 39.80 | 55.80 |
| search-three-keys | beforeinput duration (ms) | 15 | 40.00 | 48.00 | 40.00 | 56.00 |
| search-three-keys | input input delay (ms) | 15 | 1.20 | 1.40 | 0.80 | 3.70 |
| search-three-keys | input processing (ms) | 15 | 12.80 | 15.40 | 10.80 | 17.10 |
| search-three-keys | input presentation delay (ms) | 15 | 28.90 | 33.00 | 20.30 | 35.60 |
| search-three-keys | input duration (ms) | 15 | 40.00 | 48.00 | 32.00 | 56.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.80 | 1.00 | 0.40 | 2.70 |
| search-three-keys | keydown processing (ms) | 15 | 2.00 | 2.20 | 1.50 | 2.80 |
| search-three-keys | keydown presentation delay (ms) | 15 | 45.60 | 53.00 | 36.90 | 60.50 |
| search-three-keys | keydown duration (ms) | 15 | 48.00 | 56.00 | 40.00 | 64.00 |
| search-three-keys | keypress input delay (ms) | 15 | 2.70 | 2.90 | 2.10 | 3.60 |
| search-three-keys | keypress processing (ms) | 15 | 15.20 | 17.80 | 13.50 | 23.50 |
| search-three-keys | keypress presentation delay (ms) | 15 | 31.60 | 35.90 | 21.70 | 38.70 |
| search-three-keys | keypress duration (ms) | 15 | 48.00 | 56.00 | 40.00 | 64.00 |
| search-three-keys | keyup input delay (ms) | 12 | 0.25 | 0.50 | 0.00 | 22.80 |
| search-three-keys | keyup processing (ms) | 12 | 0.00 | 0.10 | 0.00 | 0.10 |
| search-three-keys | keyup presentation delay (ms) | 12 | 27.20 | 31.60 | 23.00 | 39.80 |
| search-three-keys | keyup duration (ms) | 12 | 28.00 | 32.00 | 24.00 | 40.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput presentation delay (ms) | 15 | 720.00 | 848.00 | 632.00 | 1368.00 |
| search | beforeinput duration (ms) | 15 | 720.00 | 848.00 | 632.00 | 1368.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.30 | 1.00 | 2.90 |
| search | input processing (ms) | 15 | 218.60 | 249.60 | 186.50 | 455.00 |
| search | input presentation delay (ms) | 15 | 507.50 | 542.30 | 444.30 | 910.50 |
| search | input duration (ms) | 15 | 720.00 | 848.00 | 632.00 | 1368.00 |
| search | keydown input delay (ms) | 15 | 0.70 | 0.70 | 0.40 | 0.90 |
| search | keydown processing (ms) | 15 | 2.20 | 3.00 | 1.40 | 4.00 |
| search | keydown presentation delay (ms) | 15 | 717.10 | 851.10 | 629.60 | 1371.30 |
| search | keydown duration (ms) | 15 | 720.00 | 856.00 | 632.00 | 1376.00 |
| search | keypress input delay (ms) | 15 | 2.90 | 3.70 | 2.10 | 4.90 |
| search | keypress processing (ms) | 15 | 561.20 | 680.20 | 485.70 | 1131.70 |
| search | keypress presentation delay (ms) | 15 | 163.00 | 170.20 | 136.80 | 239.60 |
| search | keypress duration (ms) | 15 | 720.00 | 856.00 | 632.00 | 1376.00 |
| search | keyup input delay (ms) | 15 | 0.40 | 0.70 | 0.10 | 252.60 |
| search | keyup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.40 |
| search | keyup presentation delay (ms) | 15 | 151.80 | 167.40 | 0.80 | 175.90 |
| search | keyup duration (ms) | 15 | 160.00 | 168.00 | 136.00 | 256.00 |

</details>

## LCP element selectors

- analytics (7/7) — `app-analytics > div.analytics-page > div.page-header > h1`
- dashboard (7/7) — `app-dashboard > div.dashboard > div.welcome-section > h1.welcome-title`
- products (7/7) — `div.products-container > div.product-card > div.product-image-wrapper > img.product-image`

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

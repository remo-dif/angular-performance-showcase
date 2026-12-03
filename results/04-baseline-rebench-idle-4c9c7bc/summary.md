# Measurement summary

- gitSha: 4c9c7bcec1c8fd366278a73f4d0c8097031105cf
- date: 2026-12-03T14:16:13.524Z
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
| category | 528.00 (448.00–616.00) | 426.00 (339.00–527.00) | 2.00 (2.00–2.00) |
| navigation | 336.00 (296.00–448.00) | 261.00 (217.00–337.00) | 1.00 (1.00–1.00) |
| orders | 408.00 (264.00–608.00) | 4085.00 (2655.00–4884.00) | 4.00 (4.00–5.00) |
| search-three-keys | 48.00 (40.00–64.00) | 0.00 (0.00–65.00) | 0.00 (0.00–1.00) |
| search | 944.00 (688.00–1720.00) | 853.00 (596.00–1624.00) | 2.00 (2.00–2.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 528.00 | 552.00 | 448.00 | 616.00 |
| navigation | Slowest observed interaction (ms) | 15 | 336.00 | 368.00 | 296.00 | 448.00 |
| orders | Slowest observed interaction (ms) | 15 | 408.00 | 456.00 | 264.00 | 608.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 48.00 | 56.00 | 40.00 | 64.00 |
| search | Slowest observed interaction (ms) | 15 | 944.00 | 1112.00 | 688.00 | 1720.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 70.00 | 70.00 | 70.00 | 70.00 |
| analytics | first-contentful-paint | 7 | 2852.47 | 2852.92 | 2851.89 | 2853.02 |
| analytics | largest-contentful-paint | 7 | 9265.11 | 9266.66 | 9260.71 | 9268.80 |
| analytics | speed-index | 7 | 2852.47 | 2852.92 | 2851.89 | 2853.02 |
| analytics | total-blocking-time | 7 | 62.00 | 63.00 | 57.00 | 65.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1640573.00 | 1640573.00 | 1640573.00 | 1640573.00 |
| analytics | dom-size | 7 | 41.00 | 41.00 | 41.00 | 41.00 |
| analytics | mainthread-work-breakdown | 7 | 430.65 | 436.00 | 425.26 | 440.75 |
| analytics | interactive | 7 | 9265.11 | 9266.66 | 9260.71 | 9268.80 |
| dashboard | Lighthouse performance (0-100) | 7 | 90.00 | 90.00 | 90.00 | 90.00 |
| dashboard | first-contentful-paint | 7 | 2852.57 | 2852.98 | 2851.97 | 2853.06 |
| dashboard | largest-contentful-paint | 7 | 3002.57 | 3002.98 | 3001.97 | 3003.06 |
| dashboard | speed-index | 7 | 2852.57 | 2852.98 | 2851.97 | 2853.06 |
| dashboard | total-blocking-time | 7 | 22.50 | 26.00 | 22.50 | 26.50 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 385708.00 | 385708.00 | 385708.00 | 385708.00 |
| dashboard | dom-size | 7 | 42.00 | 42.00 | 42.00 | 42.00 |
| dashboard | mainthread-work-breakdown | 7 | 365.97 | 369.02 | 350.40 | 369.80 |
| dashboard | interactive | 7 | 3055.23 | 3058.07 | 3054.67 | 3059.22 |
| products | Lighthouse performance (0-100) | 7 | 60.00 | 61.00 | 59.00 | 61.00 |
| products | first-contentful-paint | 7 | 2852.73 | 2853.17 | 2852.33 | 2853.57 |
| products | largest-contentful-paint | 7 | 23327.31 | 23328.11 | 23324.28 | 23333.76 |
| products | speed-index | 7 | 3369.85 | 3382.90 | 3336.07 | 3448.25 |
| products | total-blocking-time | 7 | 392.00 | 397.00 | 380.00 | 428.50 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 12966564.00 | 12966564.00 | 12966564.00 | 12966564.00 |
| products | dom-size | 7 | 75054.00 | 75054.00 | 75054.00 | 75054.00 |
| products | mainthread-work-breakdown | 7 | 2779.29 | 2848.08 | 2761.90 | 3059.00 |
| products | interactive | 7 | 24955.18 | 24955.82 | 24952.40 | 24961.26 |
| category | Benchmark target to ready frame (ms) | 15 | 532.20 | 552.40 | 441.50 | 648.60 |
| category | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| category | Action-window blocking (ms) | 15 | 426.00 | 450.00 | 339.00 | 527.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 330.90 | 360.60 | 292.40 | 438.40 |
| navigation | Long task count | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| navigation | Action-window blocking (ms) | 15 | 261.00 | 288.00 | 217.00 | 337.00 |
| orders | Benchmark target to ready frame (ms) | 15 | 4333.60 | 4667.30 | 2824.90 | 5451.80 |
| orders | Long task count | 15 | 4.00 | 4.00 | 4.00 | 5.00 |
| orders | Action-window blocking (ms) | 15 | 4085.00 | 4162.00 | 2655.00 | 4884.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 190.70 | 200.10 | 174.70 | 299.50 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 65.00 |
| search | Benchmark target to ready frame (ms) | 15 | 985.40 | 1156.20 | 699.10 | 1747.70 |
| search | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| search | Action-window blocking (ms) | 15 | 853.00 | 1024.00 | 596.00 | 1624.00 |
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
| category | keydown input delay (ms) | 15 | 0.80 | 0.80 | 0.50 | 2.00 |
| category | keydown processing (ms) | 15 | 435.70 | 455.00 | 377.70 | 522.10 |
| category | keydown presentation delay (ms) | 15 | 91.50 | 95.90 | 69.50 | 102.00 |
| category | keydown duration (ms) | 15 | 528.00 | 552.00 | 448.00 | 616.00 |
| category | keyup input delay (ms) | 15 | 80.60 | 89.60 | 0.30 | 99.60 |
| category | keyup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.40 |
| category | keyup presentation delay (ms) | 15 | 6.20 | 87.20 | 1.30 | 95.70 |
| category | keyup duration (ms) | 15 | 88.00 | 96.00 | 72.00 | 104.00 |
| navigation | click input delay (ms) | 15 | 125.00 | 138.30 | 109.30 | 171.10 |
| navigation | click processing (ms) | 15 | 188.30 | 201.80 | 171.00 | 254.10 |
| navigation | click presentation delay (ms) | 15 | 20.70 | 22.80 | 15.70 | 36.10 |
| navigation | click duration (ms) | 15 | 336.00 | 368.00 | 296.00 | 448.00 |
| navigation | mousedown input delay (ms) | 15 | 92.70 | 99.60 | 80.90 | 136.00 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 243.40 | 267.10 | 214.20 | 312.00 |
| navigation | mousedown duration (ms) | 15 | 336.00 | 368.00 | 296.00 | 448.00 |
| navigation | mouseup input delay (ms) | 15 | 125.00 | 138.10 | 109.10 | 171.00 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 205.40 | 226.00 | 186.70 | 277.00 |
| navigation | mouseup duration (ms) | 15 | 336.00 | 368.00 | 296.00 | 448.00 |
| navigation | pointerdown input delay (ms) | 15 | 55.90 | 63.70 | 48.30 | 90.10 |
| navigation | pointerdown processing (ms) | 15 | 34.80 | 41.00 | 26.70 | 45.80 |
| navigation | pointerdown presentation delay (ms) | 15 | 243.50 | 267.20 | 214.20 | 312.10 |
| navigation | pointerdown duration (ms) | 15 | 336.00 | 368.00 | 296.00 | 448.00 |
| navigation | pointerup input delay (ms) | 15 | 124.50 | 137.70 | 108.70 | 170.50 |
| navigation | pointerup processing (ms) | 15 | 0.50 | 0.50 | 0.40 | 1.00 |
| navigation | pointerup presentation delay (ms) | 15 | 205.40 | 226.00 | 186.90 | 277.00 |
| navigation | pointerup duration (ms) | 15 | 336.00 | 368.00 | 296.00 | 448.00 |
| orders | click input delay (ms) | 15 | 149.50 | 173.80 | 90.10 | 235.40 |
| orders | click processing (ms) | 15 | 229.80 | 245.90 | 150.00 | 326.60 |
| orders | click presentation delay (ms) | 15 | 29.70 | 45.00 | 20.70 | 105.90 |
| orders | click duration (ms) | 15 | 408.00 | 456.00 | 264.00 | 608.00 |
| orders | mousedown input delay (ms) | 15 | 110.20 | 128.80 | 69.10 | 188.30 |
| orders | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 1.00 |
| orders | mousedown presentation delay (ms) | 15 | 295.40 | 343.00 | 194.90 | 418.70 |
| orders | mousedown duration (ms) | 15 | 408.00 | 456.00 | 264.00 | 608.00 |
| orders | mouseover input delay (ms) | 3 | 22.40 | 31.70 | 22.00 | 31.70 |
| orders | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | mouseover presentation delay (ms) | 3 | 433.60 | 440.30 | 322.00 | 440.30 |
| orders | mouseover duration (ms) | 3 | 456.00 | 472.00 | 344.00 | 472.00 |
| orders | mouseup input delay (ms) | 15 | 149.30 | 173.60 | 90.10 | 235.30 |
| orders | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders | mouseup presentation delay (ms) | 15 | 256.40 | 301.20 | 173.90 | 372.60 |
| orders | mouseup duration (ms) | 15 | 408.00 | 456.00 | 264.00 | 608.00 |
| orders | pointerdown input delay (ms) | 15 | 66.60 | 81.50 | 43.70 | 129.40 |
| orders | pointerdown processing (ms) | 15 | 41.50 | 47.20 | 25.40 | 61.60 |
| orders | pointerdown presentation delay (ms) | 15 | 295.40 | 343.20 | 194.90 | 419.70 |
| orders | pointerdown duration (ms) | 15 | 408.00 | 456.00 | 264.00 | 608.00 |
| orders | pointerenter input delay (ms) | 3 | 22.40 | 31.70 | 22.00 | 31.70 |
| orders | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | pointerenter presentation delay (ms) | 3 | 433.60 | 440.80 | 322.00 | 440.80 |
| orders | pointerenter duration (ms) | 3 | 456.00 | 472.00 | 344.00 | 472.00 |
| orders | pointerover input delay (ms) | 3 | 22.10 | 30.80 | 21.80 | 30.80 |
| orders | pointerover processing (ms) | 3 | 0.30 | 0.40 | 0.20 | 0.40 |
| orders | pointerover presentation delay (ms) | 3 | 433.60 | 440.80 | 322.00 | 440.80 |
| orders | pointerover duration (ms) | 3 | 456.00 | 472.00 | 344.00 | 472.00 |
| orders | pointerup input delay (ms) | 15 | 148.30 | 172.20 | 89.60 | 234.90 |
| orders | pointerup processing (ms) | 15 | 0.50 | 0.60 | 0.30 | 1.10 |
| orders | pointerup presentation delay (ms) | 15 | 256.70 | 301.20 | 173.90 | 372.70 |
| orders | pointerup duration (ms) | 15 | 408.00 | 456.00 | 264.00 | 608.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 48.00 | 48.00 | 40.00 | 56.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 48.00 | 48.00 | 40.00 | 56.00 |
| search-three-keys | input input delay (ms) | 15 | 1.10 | 1.40 | 1.00 | 2.00 |
| search-three-keys | input processing (ms) | 15 | 15.60 | 21.60 | 12.20 | 34.70 |
| search-three-keys | input presentation delay (ms) | 15 | 32.10 | 34.90 | 24.40 | 39.80 |
| search-three-keys | input duration (ms) | 15 | 48.00 | 48.00 | 40.00 | 56.00 |
| search-three-keys | keydown input delay (ms) | 15 | 1.00 | 1.50 | 0.50 | 2.70 |
| search-three-keys | keydown processing (ms) | 15 | 2.00 | 3.00 | 1.50 | 4.50 |
| search-three-keys | keydown presentation delay (ms) | 15 | 47.20 | 53.60 | 39.40 | 60.60 |
| search-three-keys | keydown duration (ms) | 15 | 48.00 | 56.00 | 40.00 | 64.00 |
| search-three-keys | keypress input delay (ms) | 15 | 2.80 | 4.20 | 2.10 | 5.40 |
| search-three-keys | keypress processing (ms) | 15 | 17.70 | 22.90 | 13.50 | 36.40 |
| search-three-keys | keypress presentation delay (ms) | 15 | 30.20 | 35.20 | 22.50 | 41.40 |
| search-three-keys | keypress duration (ms) | 15 | 48.00 | 56.00 | 40.00 | 64.00 |
| search-three-keys | keyup input delay (ms) | 12 | 1.75 | 5.10 | 0.20 | 56.80 |
| search-three-keys | keyup processing (ms) | 12 | 0.00 | 0.10 | 0.00 | 0.40 |
| search-three-keys | keyup presentation delay (ms) | 12 | 31.80 | 37.30 | 0.00 | 39.90 |
| search-three-keys | keyup duration (ms) | 12 | 36.00 | 40.00 | 16.00 | 56.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 936.00 | 1104.00 | 688.00 | 1712.00 |
| search | beforeinput duration (ms) | 15 | 936.00 | 1104.00 | 688.00 | 1712.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.80 | 1.00 | 3.70 |
| search | input processing (ms) | 15 | 277.70 | 318.30 | 213.90 | 788.40 |
| search | input presentation delay (ms) | 15 | 663.30 | 750.40 | 465.00 | 1015.90 |
| search | input duration (ms) | 15 | 936.00 | 1104.00 | 680.00 | 1712.00 |
| search | keydown input delay (ms) | 15 | 0.70 | 1.00 | 0.40 | 1.90 |
| search | keydown processing (ms) | 15 | 2.30 | 2.50 | 1.80 | 3.60 |
| search | keydown presentation delay (ms) | 15 | 941.10 | 1109.30 | 685.40 | 1715.30 |
| search | keydown duration (ms) | 15 | 944.00 | 1112.00 | 688.00 | 1720.00 |
| search | keypress input delay (ms) | 15 | 2.80 | 3.30 | 2.40 | 4.90 |
| search | keypress processing (ms) | 15 | 753.70 | 867.90 | 542.50 | 1412.40 |
| search | keypress presentation delay (ms) | 15 | 194.90 | 231.40 | 136.10 | 302.70 |
| search | keypress duration (ms) | 15 | 944.00 | 1112.00 | 688.00 | 1720.00 |
| search | keyup input delay (ms) | 15 | 1.20 | 145.80 | 0.10 | 218.40 |
| search | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.90 |
| search | keyup presentation delay (ms) | 15 | 191.70 | 231.20 | 1.10 | 299.00 |
| search | keyup duration (ms) | 15 | 200.00 | 232.00 | 152.00 | 304.00 |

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

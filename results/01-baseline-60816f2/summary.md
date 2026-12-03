# Measurement summary

- gitSha: 60816f2e0bfcec01df8dd28c40dac19d2793a985
- date: 2026-12-03T10:54:34.273Z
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
| category | 528.00 (488.00–616.00) | 417.00 (379.00–523.00) | 2.00 (2.00–2.00) |
| navigation | 384.00 (336.00–440.00) | 304.00 (252.00–361.00) | 1.00 (1.00–2.00) |
| orders | 376.00 (328.00–464.00) | 3738.00 (3485.00–3900.00) | 4.00 (3.00–5.00) |
| search-three-keys | 56.00 (40.00–80.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 912.00 (816.00–1032.00) | 818.00 (722.00–954.00) | 2.00 (2.00–2.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 528.00 | 544.00 | 488.00 | 616.00 |
| navigation | Slowest observed interaction (ms) | 15 | 384.00 | 392.00 | 336.00 | 440.00 |
| orders | Slowest observed interaction (ms) | 15 | 376.00 | 400.00 | 328.00 | 464.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 56.00 | 64.00 | 40.00 | 80.00 |
| search | Slowest observed interaction (ms) | 15 | 912.00 | 968.00 | 816.00 | 1032.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 70.00 | 70.00 | 70.00 | 70.00 |
| analytics | first-contentful-paint | 7 | 2853.82 | 2862.54 | 2851.80 | 2864.72 |
| analytics | largest-contentful-paint | 7 | 9273.74 | 9283.08 | 9266.72 | 9285.70 |
| analytics | speed-index | 7 | 2853.82 | 2862.54 | 2851.80 | 2864.72 |
| analytics | total-blocking-time | 7 | 67.00 | 69.00 | 61.00 | 83.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1640573.00 | 1640573.00 | 1640573.00 | 1640573.00 |
| analytics | dom-size | 7 | 41.00 | 41.00 | 41.00 | 41.00 |
| analytics | mainthread-work-breakdown | 7 | 437.43 | 439.43 | 422.78 | 452.28 |
| analytics | interactive | 7 | 9273.74 | 9283.08 | 9266.72 | 9285.70 |
| dashboard | Lighthouse performance (0-100) | 7 | 90.00 | 90.00 | 90.00 | 90.00 |
| dashboard | first-contentful-paint | 7 | 2852.79 | 2853.03 | 2851.85 | 2853.11 |
| dashboard | largest-contentful-paint | 7 | 3002.79 | 3003.03 | 3001.85 | 3003.11 |
| dashboard | speed-index | 7 | 2852.79 | 2853.03 | 2851.85 | 2853.11 |
| dashboard | total-blocking-time | 7 | 25.50 | 27.00 | 22.50 | 39.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 385708.00 | 385708.00 | 385708.00 | 385708.00 |
| dashboard | dom-size | 7 | 42.00 | 42.00 | 42.00 | 42.00 |
| dashboard | mainthread-work-breakdown | 7 | 362.04 | 378.84 | 350.66 | 457.25 |
| dashboard | interactive | 7 | 3058.56 | 3060.00 | 3055.20 | 3073.19 |
| products | Lighthouse performance (0-100) | 7 | 59.00 | 60.00 | 59.00 | 60.00 |
| products | first-contentful-paint | 7 | 2852.99 | 2853.78 | 2852.38 | 3001.52 |
| products | largest-contentful-paint | 7 | 23328.90 | 23332.59 | 23326.64 | 23338.57 |
| products | speed-index | 7 | 3377.09 | 3404.77 | 3337.00 | 3424.87 |
| products | total-blocking-time | 7 | 411.50 | 417.50 | 387.50 | 424.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 12966564.00 | 12966564.00 | 12966564.00 | 12966564.00 |
| products | dom-size | 7 | 75054.00 | 75054.00 | 75054.00 | 75054.00 |
| products | mainthread-work-breakdown | 7 | 2905.68 | 2995.86 | 2822.84 | 3054.97 |
| products | interactive | 7 | 24956.52 | 24960.09 | 24954.56 | 24966.07 |
| category | Benchmark target to ready frame (ms) | 15 | 520.80 | 546.30 | 481.70 | 625.30 |
| category | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| category | Action-window blocking (ms) | 15 | 417.00 | 435.00 | 379.00 | 523.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 376.40 | 389.60 | 326.00 | 438.60 |
| navigation | Long task count | 15 | 1.00 | 1.00 | 1.00 | 2.00 |
| navigation | Action-window blocking (ms) | 15 | 304.00 | 321.00 | 252.00 | 361.00 |
| orders | Benchmark target to ready frame (ms) | 15 | 4197.60 | 4292.40 | 3760.30 | 4436.50 |
| orders | Long task count | 15 | 4.00 | 5.00 | 3.00 | 5.00 |
| orders | Action-window blocking (ms) | 15 | 3738.00 | 3844.00 | 3485.00 | 3900.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 196.20 | 210.40 | 166.40 | 246.10 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 937.40 | 1005.80 | 849.00 | 1092.60 |
| search | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| search | Action-window blocking (ms) | 15 | 818.00 | 881.00 | 722.00 | 954.00 |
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
| category | keydown input delay (ms) | 15 | 0.70 | 1.10 | 0.40 | 1.40 |
| category | keydown processing (ms) | 15 | 437.10 | 447.50 | 401.60 | 520.60 |
| category | keydown presentation delay (ms) | 15 | 89.80 | 95.10 | 81.80 | 99.90 |
| category | keydown duration (ms) | 15 | 528.00 | 544.00 | 488.00 | 616.00 |
| category | keyup input delay (ms) | 15 | 78.60 | 90.80 | 0.30 | 105.40 |
| category | keyup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.50 |
| category | keyup presentation delay (ms) | 15 | 5.70 | 86.40 | 0.00 | 95.30 |
| category | keyup duration (ms) | 15 | 88.00 | 96.00 | 72.00 | 104.00 |
| navigation | click input delay (ms) | 15 | 146.60 | 155.10 | 118.00 | 159.30 |
| navigation | click processing (ms) | 15 | 212.50 | 219.20 | 187.40 | 249.00 |
| navigation | click presentation delay (ms) | 15 | 23.30 | 26.20 | 14.90 | 38.10 |
| navigation | click duration (ms) | 15 | 384.00 | 392.00 | 336.00 | 440.00 |
| navigation | mousedown input delay (ms) | 15 | 109.20 | 112.70 | 80.60 | 113.50 |
| navigation | mousedown processing (ms) | 15 | 0.10 | 0.10 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 271.60 | 282.60 | 243.80 | 328.80 |
| navigation | mousedown duration (ms) | 15 | 384.00 | 392.00 | 336.00 | 440.00 |
| navigation | mouseover input delay (ms) | 2 | 24.25 | 26.40 | 22.10 | 26.40 |
| navigation | mouseover processing (ms) | 2 | 0.10 | 0.20 | 0.00 | 0.20 |
| navigation | mouseover presentation delay (ms) | 2 | 351.65 | 365.60 | 337.70 | 365.60 |
| navigation | mouseover duration (ms) | 2 | 376.00 | 392.00 | 360.00 | 392.00 |
| navigation | mouseup input delay (ms) | 15 | 146.60 | 155.10 | 117.90 | 159.10 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.30 |
| navigation | mouseup presentation delay (ms) | 15 | 237.10 | 246.50 | 210.70 | 284.80 |
| navigation | mouseup duration (ms) | 15 | 384.00 | 392.00 | 336.00 | 440.00 |
| navigation | pointerdown input delay (ms) | 15 | 61.70 | 66.60 | 47.60 | 74.10 |
| navigation | pointerdown processing (ms) | 15 | 40.90 | 46.50 | 33.00 | 50.10 |
| navigation | pointerdown presentation delay (ms) | 15 | 271.70 | 282.60 | 244.00 | 328.90 |
| navigation | pointerdown duration (ms) | 15 | 384.00 | 392.00 | 336.00 | 440.00 |
| navigation | pointerenter input delay (ms) | 2 | 24.15 | 26.20 | 22.10 | 26.20 |
| navigation | pointerenter processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 2 | 351.85 | 365.80 | 337.90 | 365.80 |
| navigation | pointerenter duration (ms) | 2 | 376.00 | 392.00 | 360.00 | 392.00 |
| navigation | pointerover input delay (ms) | 2 | 23.95 | 26.00 | 21.90 | 26.00 |
| navigation | pointerover processing (ms) | 2 | 0.20 | 0.20 | 0.20 | 0.20 |
| navigation | pointerover presentation delay (ms) | 2 | 351.85 | 365.80 | 337.90 | 365.80 |
| navigation | pointerover duration (ms) | 2 | 376.00 | 392.00 | 360.00 | 392.00 |
| navigation | pointerup input delay (ms) | 15 | 146.20 | 152.50 | 117.30 | 158.70 |
| navigation | pointerup processing (ms) | 15 | 0.40 | 0.60 | 0.20 | 2.80 |
| navigation | pointerup presentation delay (ms) | 15 | 237.10 | 246.50 | 210.70 | 284.80 |
| navigation | pointerup duration (ms) | 15 | 384.00 | 392.00 | 336.00 | 440.00 |
| orders | click input delay (ms) | 15 | 139.60 | 154.70 | 122.90 | 177.70 |
| orders | click processing (ms) | 15 | 212.10 | 222.30 | 171.50 | 257.00 |
| orders | click presentation delay (ms) | 15 | 27.90 | 30.80 | 19.50 | 41.10 |
| orders | click duration (ms) | 15 | 376.00 | 400.00 | 328.00 | 464.00 |
| orders | mousedown input delay (ms) | 15 | 103.40 | 107.90 | 92.80 | 129.20 |
| orders | mousedown processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders | mousedown presentation delay (ms) | 15 | 274.60 | 293.50 | 235.00 | 336.00 |
| orders | mousedown duration (ms) | 15 | 376.00 | 400.00 | 328.00 | 464.00 |
| orders | mouseup input delay (ms) | 15 | 139.40 | 154.60 | 122.90 | 177.40 |
| orders | mouseup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.60 |
| orders | mouseup presentation delay (ms) | 15 | 238.50 | 246.30 | 191.10 | 286.30 |
| orders | mouseup duration (ms) | 15 | 376.00 | 400.00 | 328.00 | 464.00 |
| orders | pointerdown input delay (ms) | 15 | 63.10 | 66.30 | 51.10 | 78.80 |
| orders | pointerdown processing (ms) | 15 | 41.70 | 46.10 | 34.40 | 64.80 |
| orders | pointerdown presentation delay (ms) | 15 | 274.60 | 293.80 | 235.00 | 336.10 |
| orders | pointerdown duration (ms) | 15 | 376.00 | 400.00 | 328.00 | 464.00 |
| orders | pointerup input delay (ms) | 15 | 139.00 | 154.20 | 122.50 | 177.10 |
| orders | pointerup processing (ms) | 15 | 0.40 | 0.40 | 0.30 | 0.60 |
| orders | pointerup presentation delay (ms) | 15 | 238.50 | 246.30 | 191.10 | 286.60 |
| orders | pointerup duration (ms) | 15 | 376.00 | 400.00 | 328.00 | 464.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 48.00 | 64.00 | 40.00 | 80.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 48.00 | 64.00 | 40.00 | 80.00 |
| search-three-keys | input input delay (ms) | 15 | 1.40 | 2.40 | 1.00 | 4.00 |
| search-three-keys | input processing (ms) | 15 | 17.20 | 18.40 | 11.00 | 28.50 |
| search-three-keys | input presentation delay (ms) | 15 | 36.50 | 41.70 | 23.80 | 44.30 |
| search-three-keys | input duration (ms) | 15 | 48.00 | 56.00 | 32.00 | 72.00 |
| search-three-keys | keydown input delay (ms) | 15 | 1.10 | 1.50 | 0.60 | 2.80 |
| search-three-keys | keydown processing (ms) | 15 | 2.00 | 2.30 | 1.50 | 3.20 |
| search-three-keys | keydown presentation delay (ms) | 15 | 52.10 | 61.20 | 37.60 | 75.70 |
| search-three-keys | keydown duration (ms) | 15 | 56.00 | 64.00 | 40.00 | 80.00 |
| search-three-keys | keypress input delay (ms) | 15 | 2.80 | 3.40 | 2.30 | 4.30 |
| search-three-keys | keypress processing (ms) | 15 | 20.10 | 21.70 | 13.80 | 37.20 |
| search-three-keys | keypress presentation delay (ms) | 15 | 35.60 | 39.30 | 23.70 | 41.30 |
| search-three-keys | keypress duration (ms) | 15 | 56.00 | 64.00 | 40.00 | 80.00 |
| search-three-keys | keyup input delay (ms) | 15 | 19.70 | 25.40 | 0.10 | 35.20 |
| search-three-keys | keyup processing (ms) | 15 | 0.00 | 0.30 | 0.00 | 1.20 |
| search-three-keys | keyup presentation delay (ms) | 15 | 31.70 | 44.20 | 4.50 | 47.10 |
| search-three-keys | keyup duration (ms) | 15 | 32.00 | 48.00 | 24.00 | 72.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput presentation delay (ms) | 15 | 904.00 | 967.80 | 816.00 | 1032.00 |
| search | beforeinput duration (ms) | 15 | 904.00 | 968.00 | 816.00 | 1032.00 |
| search | input input delay (ms) | 15 | 1.20 | 1.70 | 1.00 | 2.80 |
| search | input processing (ms) | 15 | 252.30 | 289.90 | 235.10 | 308.50 |
| search | input presentation delay (ms) | 15 | 651.40 | 672.80 | 554.60 | 718.80 |
| search | input duration (ms) | 15 | 904.00 | 968.00 | 808.00 | 1024.00 |
| search | keydown input delay (ms) | 15 | 0.60 | 0.60 | 0.40 | 4.70 |
| search | keydown processing (ms) | 15 | 2.30 | 3.00 | 1.60 | 11.50 |
| search | keydown presentation delay (ms) | 15 | 908.60 | 965.30 | 813.50 | 1028.30 |
| search | keydown duration (ms) | 15 | 912.00 | 968.00 | 816.00 | 1032.00 |
| search | keypress input delay (ms) | 15 | 3.10 | 3.70 | 2.40 | 16.20 |
| search | keypress processing (ms) | 15 | 690.90 | 758.90 | 638.10 | 826.10 |
| search | keypress presentation delay (ms) | 15 | 195.30 | 205.20 | 159.10 | 226.50 |
| search | keypress duration (ms) | 15 | 912.00 | 968.00 | 816.00 | 1032.00 |
| search | keyup input delay (ms) | 15 | 0.50 | 1.20 | 0.00 | 228.50 |
| search | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 15 | 191.90 | 206.40 | 3.50 | 223.60 |
| search | keyup duration (ms) | 15 | 200.00 | 208.00 | 160.00 | 232.00 |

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

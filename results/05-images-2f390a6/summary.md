# Measurement summary

- gitSha: 2f390a63b3e4aa8b7b58b7e652e6208edac89b58
- date: 2026-12-03T14:33:29.509Z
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
| category | 864.00 (824.00–952.00) | 771.00 (726.00–868.00) | 2.00 (2.00–2.00) |
| navigation | 544.00 (488.00–592.00) | 478.00 (412.00–528.00) | 1.00 (1.00–2.00) |
| orders | 536.00 (472.00–624.00) | 3610.00 (3399.00–3753.00) | 3.00 (3.00–4.00) |
| search-three-keys | 80.00 (56.00–120.00) | 66.00 (17.00–122.00) | 3.00 (2.00–4.00) |
| search | 1424.00 (1048.00–1776.00) | 1349.00 (966.00–1629.00) | 2.00 (2.00–2.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 864.00 | 912.00 | 824.00 | 952.00 |
| navigation | Slowest observed interaction (ms) | 15 | 544.00 | 576.00 | 488.00 | 592.00 |
| orders | Slowest observed interaction (ms) | 15 | 536.00 | 576.00 | 472.00 | 624.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 80.00 | 88.00 | 56.00 | 120.00 |
| search | Slowest observed interaction (ms) | 15 | 1424.00 | 1560.00 | 1048.00 | 1776.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 70.00 | 70.00 | 70.00 | 70.00 |
| analytics | first-contentful-paint | 7 | 2854.14 | 2854.41 | 2853.04 | 2854.69 |
| analytics | largest-contentful-paint | 7 | 9268.77 | 9271.31 | 9261.56 | 9272.04 |
| analytics | speed-index | 7 | 2854.14 | 2854.41 | 2853.04 | 2854.69 |
| analytics | total-blocking-time | 7 | 63.00 | 65.00 | 57.00 | 65.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1646441.00 | 1646441.00 | 1646441.00 | 1646441.00 |
| analytics | dom-size | 7 | 41.00 | 41.00 | 41.00 | 41.00 |
| analytics | mainthread-work-breakdown | 7 | 436.13 | 443.10 | 412.87 | 443.91 |
| analytics | interactive | 7 | 9268.77 | 9271.31 | 9261.56 | 9272.04 |
| dashboard | Lighthouse performance (0-100) | 7 | 89.00 | 89.00 | 89.00 | 90.00 |
| dashboard | first-contentful-paint | 7 | 2854.60 | 2855.04 | 2853.42 | 2855.30 |
| dashboard | largest-contentful-paint | 7 | 3004.60 | 3005.04 | 3003.42 | 3005.30 |
| dashboard | speed-index | 7 | 2854.60 | 2855.04 | 2853.42 | 2855.30 |
| dashboard | total-blocking-time | 7 | 27.00 | 30.00 | 23.50 | 30.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 391576.00 | 391576.00 | 391576.00 | 391576.00 |
| dashboard | dom-size | 7 | 42.00 | 42.00 | 42.00 | 42.00 |
| dashboard | mainthread-work-breakdown | 7 | 365.62 | 391.99 | 355.88 | 413.01 |
| dashboard | interactive | 7 | 3062.25 | 3063.92 | 3057.95 | 3065.26 |
| products | Lighthouse performance (0-100) | 7 | 42.00 | 42.00 | 41.00 | 42.00 |
| products | first-contentful-paint | 7 | 2853.51 | 2994.24 | 2852.35 | 2996.02 |
| products | largest-contentful-paint | 7 | 9301.38 | 9308.23 | 9234.53 | 9314.13 |
| products | speed-index | 7 | 2853.51 | 2994.24 | 2852.35 | 2996.02 |
| products | total-blocking-time | 7 | 2269.00 | 2306.00 | 2229.00 | 2353.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 1616627.00 | 1616627.00 | 1616627.00 | 1616627.00 |
| products | dom-size | 7 | 85054.00 | 85054.00 | 85054.00 | 85054.00 |
| products | mainthread-work-breakdown | 7 | 4859.29 | 4914.75 | 4808.00 | 4921.98 |
| products | interactive | 7 | 9301.38 | 9308.23 | 9242.03 | 9314.13 |
| category | Benchmark target to ready frame (ms) | 15 | 880.40 | 937.20 | 833.10 | 970.80 |
| category | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| category | Action-window blocking (ms) | 15 | 771.00 | 824.00 | 726.00 | 868.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 589.20 | 626.90 | 530.40 | 650.70 |
| navigation | Long task count | 15 | 1.00 | 1.00 | 1.00 | 2.00 |
| navigation | Action-window blocking (ms) | 15 | 478.00 | 506.00 | 412.00 | 528.00 |
| orders | Benchmark target to ready frame (ms) | 15 | 4032.90 | 4122.90 | 3621.50 | 4328.40 |
| orders | Long task count | 15 | 3.00 | 4.00 | 3.00 | 4.00 |
| orders | Action-window blocking (ms) | 15 | 3610.00 | 3696.00 | 3399.00 | 3753.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 304.70 | 311.10 | 244.30 | 359.70 |
| search-three-keys | Long task count | 15 | 3.00 | 3.00 | 2.00 | 4.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 66.00 | 94.00 | 17.00 | 122.00 |
| search | Benchmark target to ready frame (ms) | 15 | 1519.70 | 1637.20 | 1124.00 | 1882.10 |
| search | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| search | Action-window blocking (ms) | 15 | 1349.00 | 1494.00 | 966.00 | 1629.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-P4VRVO7V.js | Raw bytes | 1 | 348051.00 | 348051.00 | 348051.00 | 348051.00 |
| main-P4VRVO7V.js | Gzip bytes | 1 | 103024.00 | 103024.00 | 103024.00 | 103024.00 |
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
| category | keydown input delay (ms) | 15 | 0.50 | 0.80 | 0.30 | 6.60 |
| category | keydown processing (ms) | 15 | 750.40 | 796.60 | 686.60 | 828.80 |
| category | keydown presentation delay (ms) | 15 | 112.70 | 128.00 | 97.20 | 144.30 |
| category | keydown duration (ms) | 15 | 864.00 | 912.00 | 824.00 | 952.00 |
| category | keyup input delay (ms) | 15 | 122.50 | 138.40 | 0.40 | 156.10 |
| category | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| category | keyup presentation delay (ms) | 15 | 5.90 | 8.70 | 2.60 | 111.60 |
| category | keyup duration (ms) | 15 | 136.00 | 144.00 | 112.00 | 160.00 |
| navigation | click input delay (ms) | 15 | 162.80 | 174.20 | 143.50 | 214.20 |
| navigation | click processing (ms) | 15 | 353.90 | 377.00 | 318.10 | 415.90 |
| navigation | click presentation delay (ms) | 15 | 23.60 | 25.30 | 16.50 | 34.60 |
| navigation | click duration (ms) | 15 | 544.00 | 576.00 | 488.00 | 592.00 |
| navigation | mousedown input delay (ms) | 15 | 117.00 | 126.20 | 103.10 | 134.80 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 1.40 |
| navigation | mousedown presentation delay (ms) | 15 | 425.00 | 451.30 | 379.40 | 480.90 |
| navigation | mousedown duration (ms) | 15 | 544.00 | 576.00 | 488.00 | 592.00 |
| navigation | mouseover input delay (ms) | 3 | 20.00 | 28.00 | 18.80 | 28.00 |
| navigation | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 3 | 500.00 | 548.00 | 477.20 | 548.00 |
| navigation | mouseover duration (ms) | 3 | 520.00 | 576.00 | 496.00 | 576.00 |
| navigation | mouseup input delay (ms) | 15 | 162.60 | 174.20 | 143.50 | 214.20 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| navigation | mouseup presentation delay (ms) | 15 | 377.80 | 405.20 | 339.60 | 440.50 |
| navigation | mouseup duration (ms) | 15 | 544.00 | 576.00 | 488.00 | 592.00 |
| navigation | pointerdown input delay (ms) | 15 | 70.20 | 78.40 | 61.60 | 85.40 |
| navigation | pointerdown processing (ms) | 15 | 46.90 | 51.10 | 35.20 | 53.10 |
| navigation | pointerdown presentation delay (ms) | 15 | 425.20 | 451.30 | 379.40 | 480.90 |
| navigation | pointerdown duration (ms) | 15 | 544.00 | 576.00 | 488.00 | 592.00 |
| navigation | pointerenter input delay (ms) | 3 | 20.00 | 27.80 | 18.80 | 27.80 |
| navigation | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 3 | 500.00 | 548.20 | 477.20 | 548.20 |
| navigation | pointerenter duration (ms) | 3 | 520.00 | 576.00 | 496.00 | 576.00 |
| navigation | pointerover input delay (ms) | 3 | 19.80 | 27.60 | 18.50 | 27.60 |
| navigation | pointerover processing (ms) | 3 | 0.20 | 0.30 | 0.20 | 0.30 |
| navigation | pointerover presentation delay (ms) | 3 | 500.00 | 548.20 | 477.20 | 548.20 |
| navigation | pointerover duration (ms) | 3 | 520.00 | 576.00 | 496.00 | 576.00 |
| navigation | pointerup input delay (ms) | 15 | 161.90 | 173.60 | 143.10 | 213.40 |
| navigation | pointerup processing (ms) | 15 | 0.40 | 0.60 | 0.20 | 0.80 |
| navigation | pointerup presentation delay (ms) | 15 | 377.80 | 405.20 | 339.80 | 440.50 |
| navigation | pointerup duration (ms) | 15 | 544.00 | 576.00 | 488.00 | 592.00 |
| orders | click input delay (ms) | 15 | 156.60 | 180.10 | 139.60 | 204.40 |
| orders | click processing (ms) | 15 | 348.60 | 364.30 | 306.10 | 415.30 |
| orders | click presentation delay (ms) | 15 | 28.30 | 30.60 | 19.50 | 38.90 |
| orders | click duration (ms) | 15 | 536.00 | 576.00 | 472.00 | 624.00 |
| orders | mousedown input delay (ms) | 15 | 116.00 | 133.00 | 100.10 | 137.40 |
| orders | mousedown processing (ms) | 15 | 0.10 | 0.20 | 0.00 | 0.20 |
| orders | mousedown presentation delay (ms) | 15 | 419.80 | 452.40 | 363.40 | 489.50 |
| orders | mousedown duration (ms) | 15 | 536.00 | 576.00 | 472.00 | 624.00 |
| orders | mouseover input delay (ms) | 2 | 26.70 | 27.90 | 25.50 | 27.90 |
| orders | mouseover processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | mouseover presentation delay (ms) | 2 | 533.30 | 564.10 | 502.50 | 564.10 |
| orders | mouseover duration (ms) | 2 | 560.00 | 592.00 | 528.00 | 592.00 |
| orders | mouseup input delay (ms) | 15 | 156.40 | 180.10 | 139.50 | 204.40 |
| orders | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| orders | mouseup presentation delay (ms) | 15 | 376.80 | 391.50 | 332.40 | 443.70 |
| orders | mouseup duration (ms) | 15 | 536.00 | 576.00 | 472.00 | 624.00 |
| orders | pointerdown input delay (ms) | 15 | 69.00 | 78.60 | 58.00 | 100.80 |
| orders | pointerdown processing (ms) | 15 | 47.10 | 51.60 | 32.40 | 55.30 |
| orders | pointerdown presentation delay (ms) | 15 | 420.00 | 452.40 | 363.40 | 489.60 |
| orders | pointerdown duration (ms) | 15 | 536.00 | 576.00 | 472.00 | 624.00 |
| orders | pointerenter input delay (ms) | 2 | 26.70 | 27.90 | 25.50 | 27.90 |
| orders | pointerenter processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | pointerenter presentation delay (ms) | 2 | 533.30 | 564.10 | 502.50 | 564.10 |
| orders | pointerenter duration (ms) | 2 | 560.00 | 592.00 | 528.00 | 592.00 |
| orders | pointerover input delay (ms) | 2 | 26.40 | 27.50 | 25.30 | 27.50 |
| orders | pointerover processing (ms) | 2 | 0.20 | 0.20 | 0.20 | 0.20 |
| orders | pointerover presentation delay (ms) | 2 | 533.40 | 564.30 | 502.50 | 564.30 |
| orders | pointerover duration (ms) | 2 | 560.00 | 592.00 | 528.00 | 592.00 |
| orders | pointerup input delay (ms) | 15 | 156.10 | 179.60 | 139.20 | 204.00 |
| orders | pointerup processing (ms) | 15 | 0.40 | 0.50 | 0.30 | 0.50 |
| orders | pointerup presentation delay (ms) | 15 | 376.80 | 391.60 | 332.50 | 443.90 |
| orders | pointerup duration (ms) | 15 | 536.00 | 576.00 | 472.00 | 624.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 56.00 | 64.00 | 48.00 | 72.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 72.00 |
| search-three-keys | input input delay (ms) | 15 | 1.30 | 1.50 | 1.00 | 2.60 |
| search-three-keys | input processing (ms) | 15 | 22.00 | 26.00 | 14.80 | 28.20 |
| search-three-keys | input presentation delay (ms) | 15 | 39.10 | 43.10 | 28.30 | 47.30 |
| search-three-keys | input duration (ms) | 15 | 56.00 | 64.00 | 48.00 | 72.00 |
| search-three-keys | keydown input delay (ms) | 15 | 4.60 | 6.80 | 0.70 | 54.90 |
| search-three-keys | keydown processing (ms) | 15 | 1.90 | 2.10 | 1.40 | 3.10 |
| search-three-keys | keydown presentation delay (ms) | 15 | 61.60 | 67.60 | 53.50 | 77.80 |
| search-three-keys | keydown duration (ms) | 15 | 64.00 | 72.00 | 56.00 | 120.00 |
| search-three-keys | keypress input delay (ms) | 15 | 6.00 | 7.60 | 2.20 | 55.60 |
| search-three-keys | keypress processing (ms) | 15 | 23.90 | 27.60 | 18.80 | 31.40 |
| search-three-keys | keypress presentation delay (ms) | 15 | 39.90 | 45.10 | 32.20 | 51.10 |
| search-three-keys | keypress duration (ms) | 15 | 64.00 | 72.00 | 56.00 | 120.00 |
| search-three-keys | keyup input delay (ms) | 14 | 44.05 | 69.60 | 0.30 | 100.80 |
| search-three-keys | keyup processing (ms) | 14 | 0.10 | 0.20 | 0.00 | 0.40 |
| search-three-keys | keyup presentation delay (ms) | 14 | 39.40 | 45.30 | 1.70 | 55.60 |
| search-three-keys | keyup duration (ms) | 14 | 56.00 | 80.00 | 16.00 | 104.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search | beforeinput presentation delay (ms) | 15 | 1424.00 | 1560.00 | 1047.80 | 1704.00 |
| search | beforeinput duration (ms) | 15 | 1424.00 | 1560.00 | 1048.00 | 1704.00 |
| search | input input delay (ms) | 15 | 1.40 | 1.60 | 1.10 | 4.70 |
| search | input processing (ms) | 15 | 617.50 | 757.10 | 509.30 | 1014.50 |
| search | input presentation delay (ms) | 15 | 745.90 | 781.80 | 537.40 | 941.30 |
| search | input duration (ms) | 15 | 1416.00 | 1560.00 | 1048.00 | 1704.00 |
| search | keydown input delay (ms) | 15 | 0.50 | 1.10 | 0.30 | 144.50 |
| search | keydown processing (ms) | 15 | 2.00 | 3.90 | 1.60 | 4.80 |
| search | keydown presentation delay (ms) | 15 | 1422.00 | 1558.00 | 1045.60 | 1701.70 |
| search | keydown duration (ms) | 15 | 1424.00 | 1560.00 | 1048.00 | 1776.00 |
| search | keypress input delay (ms) | 15 | 2.60 | 5.90 | 2.00 | 149.20 |
| search | keypress processing (ms) | 15 | 1192.00 | 1281.20 | 856.50 | 1463.90 |
| search | keypress presentation delay (ms) | 15 | 238.30 | 272.30 | 189.10 | 325.30 |
| search | keypress duration (ms) | 15 | 1424.00 | 1560.00 | 1048.00 | 1776.00 |
| search | keyup input delay (ms) | 15 | 0.30 | 1.50 | 0.10 | 209.30 |
| search | keyup processing (ms) | 15 | 0.00 | 0.10 | 0.00 | 0.20 |
| search | keyup presentation delay (ms) | 15 | 239.80 | 271.70 | 6.70 | 327.90 |
| search | keyup duration (ms) | 15 | 240.00 | 272.00 | 192.00 | 328.00 |

</details>

## LCP element selectors

- analytics (7/7) — `app-analytics > div.analytics-page > div.page-header > h1`
- dashboard (7/7) — `app-dashboard > div.dashboard > div.welcome-section > h1.welcome-title`
- products (7/7) — `div.product-card > div.product-image-wrapper > picture > img.product-image`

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

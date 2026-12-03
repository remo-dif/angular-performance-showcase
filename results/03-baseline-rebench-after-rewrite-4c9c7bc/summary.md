# Measurement summary

- gitSha: 4c9c7bcec1c8fd366278a73f4d0c8097031105cf
- date: 2026-12-03T13:45:32.442Z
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
| category | 1992.00 (552.00–4664.00) | 1909.00 (453.00–4612.00) | 2.00 (2.00–2.00) |
| navigation | 952.00 (296.00–1928.00) | 863.00 (212.00–1780.00) | 1.00 (1.00–2.00) |
| orders | 1408.00 (432.00–1888.00) | 16477.00 (7051.00–20588.00) | 4.00 (3.00–5.00) |
| search-three-keys | 248.00 (120.00–856.00) | 258.00 (49.00–1005.00) | 4.00 (1.00–5.00) |
| search | 2824.00 (1256.00–5008.00) | 2750.00 (1162.00–5017.00) | 2.00 (2.00–3.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 1992.00 | 2480.00 | 552.00 | 4664.00 |
| navigation | Slowest observed interaction (ms) | 15 | 952.00 | 1376.00 | 296.00 | 1928.00 |
| orders | Slowest observed interaction (ms) | 15 | 1408.00 | 1800.00 | 432.00 | 1888.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 248.00 | 376.00 | 120.00 | 856.00 |
| search | Slowest observed interaction (ms) | 15 | 2824.00 | 3384.00 | 1256.00 | 5008.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 70.00 | 70.00 | 70.00 | 70.00 |
| analytics | first-contentful-paint | 7 | 2853.34 | 2854.34 | 2852.25 | 2854.95 |
| analytics | largest-contentful-paint | 7 | 9279.43 | 9283.01 | 9275.29 | 9285.56 |
| analytics | speed-index | 7 | 2853.34 | 2854.34 | 2852.25 | 2854.95 |
| analytics | total-blocking-time | 7 | 74.00 | 78.00 | 69.00 | 81.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1640573.00 | 1640573.00 | 1640573.00 | 1640573.00 |
| analytics | dom-size | 7 | 41.00 | 41.00 | 41.00 | 41.00 |
| analytics | mainthread-work-breakdown | 7 | 476.11 | 490.29 | 441.69 | 526.66 |
| analytics | interactive | 7 | 9279.43 | 9283.01 | 9275.29 | 9285.56 |
| dashboard | Lighthouse performance (0-100) | 7 | 89.00 | 90.00 | 89.00 | 90.00 |
| dashboard | first-contentful-paint | 7 | 2854.29 | 2855.83 | 2852.52 | 2857.14 |
| dashboard | largest-contentful-paint | 7 | 3004.29 | 3005.83 | 3002.52 | 3007.14 |
| dashboard | speed-index | 7 | 2854.29 | 2855.83 | 2852.52 | 2857.14 |
| dashboard | total-blocking-time | 7 | 27.50 | 29.00 | 23.00 | 30.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 385708.00 | 385708.00 | 385708.00 | 385708.00 |
| dashboard | dom-size | 7 | 42.00 | 42.00 | 42.00 | 42.00 |
| dashboard | mainthread-work-breakdown | 7 | 372.31 | 377.70 | 361.23 | 387.30 |
| dashboard | interactive | 7 | 3063.58 | 3064.51 | 3057.09 | 3064.89 |
| products | Lighthouse performance (0-100) | 7 | 59.00 | 60.00 | 55.00 | 60.00 |
| products | first-contentful-paint | 7 | 2854.48 | 3019.06 | 2853.30 | 3022.70 |
| products | largest-contentful-paint | 7 | 23341.00 | 23345.60 | 23331.96 | 23350.55 |
| products | speed-index | 7 | 3386.46 | 3472.27 | 3331.78 | 3483.07 |
| products | total-blocking-time | 7 | 424.50 | 467.00 | 408.00 | 554.50 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 12966564.00 | 12966564.00 | 12966564.00 | 12966564.00 |
| products | dom-size | 7 | 75054.00 | 75054.00 | 75054.00 | 75054.00 |
| products | mainthread-work-breakdown | 7 | 2997.39 | 3223.44 | 2922.55 | 3525.07 |
| products | interactive | 7 | 24968.50 | 24973.10 | 24959.46 | 24978.05 |
| category | Benchmark target to ready frame (ms) | 15 | 2011.80 | 2482.30 | 555.00 | 4724.60 |
| category | Long task count | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| category | Action-window blocking (ms) | 15 | 1909.00 | 2378.00 | 453.00 | 4612.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 936.20 | 1370.00 | 289.50 | 1939.80 |
| navigation | Long task count | 15 | 1.00 | 1.00 | 1.00 | 2.00 |
| navigation | Action-window blocking (ms) | 15 | 863.00 | 1297.00 | 212.00 | 1780.00 |
| orders | Benchmark target to ready frame (ms) | 15 | 16797.50 | 18944.60 | 7575.20 | 20847.80 |
| orders | Long task count | 15 | 4.00 | 4.00 | 3.00 | 5.00 |
| orders | Action-window blocking (ms) | 15 | 16477.00 | 17591.00 | 7051.00 | 20588.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 619.30 | 743.60 | 381.10 | 1231.90 |
| search-three-keys | Long task count | 15 | 4.00 | 5.00 | 1.00 | 5.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 258.00 | 533.00 | 49.00 | 1005.00 |
| search | Benchmark target to ready frame (ms) | 15 | 2853.80 | 3503.20 | 1297.50 | 5220.80 |
| search | Long task count | 15 | 2.00 | 2.00 | 2.00 | 3.00 |
| search | Action-window blocking (ms) | 15 | 2750.00 | 3319.00 | 1162.00 | 5017.00 |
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
| category | keydown input delay (ms) | 15 | 0.50 | 1.90 | 0.30 | 4.20 |
| category | keydown processing (ms) | 15 | 1583.10 | 2209.10 | 457.20 | 3990.50 |
| category | keydown presentation delay (ms) | 15 | 270.60 | 459.80 | 92.60 | 673.00 |
| category | keydown duration (ms) | 15 | 1992.00 | 2480.00 | 552.00 | 4664.00 |
| category | keyup input delay (ms) | 15 | 171.10 | 315.40 | 0.30 | 723.20 |
| category | keyup processing (ms) | 15 | 0.10 | 0.30 | 0.00 | 1.40 |
| category | keyup presentation delay (ms) | 15 | 20.00 | 261.90 | 4.80 | 460.80 |
| category | keyup duration (ms) | 15 | 288.00 | 464.00 | 88.00 | 744.00 |
| navigation | click input delay (ms) | 15 | 374.20 | 431.10 | 93.60 | 686.10 |
| navigation | click processing (ms) | 15 | 492.10 | 825.50 | 166.20 | 1142.10 |
| navigation | click presentation delay (ms) | 15 | 38.40 | 56.50 | 21.40 | 99.80 |
| navigation | click duration (ms) | 15 | 952.00 | 1376.00 | 296.00 | 1928.00 |
| navigation | mousedown input delay (ms) | 15 | 291.20 | 374.10 | 70.30 | 557.80 |
| navigation | mousedown processing (ms) | 15 | 0.20 | 0.30 | 0.00 | 1.60 |
| navigation | mousedown presentation delay (ms) | 15 | 755.60 | 964.80 | 215.20 | 1386.00 |
| navigation | mousedown duration (ms) | 15 | 952.00 | 1376.00 | 296.00 | 1928.00 |
| navigation | mouseover input delay (ms) | 6 | 74.65 | 104.50 | 17.20 | 129.60 |
| navigation | mouseover processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | mouseover presentation delay (ms) | 6 | 969.30 | 1158.40 | 302.80 | 1823.50 |
| navigation | mouseover duration (ms) | 6 | 1044.00 | 1288.00 | 320.00 | 1928.00 |
| navigation | mouseup input delay (ms) | 15 | 374.20 | 431.10 | 93.60 | 686.00 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| navigation | mouseup presentation delay (ms) | 15 | 557.00 | 856.90 | 188.10 | 1242.00 |
| navigation | mouseup duration (ms) | 15 | 952.00 | 1376.00 | 296.00 | 1928.00 |
| navigation | pointerdown input delay (ms) | 15 | 162.30 | 221.40 | 43.20 | 494.60 |
| navigation | pointerdown processing (ms) | 15 | 110.60 | 199.00 | 27.10 | 294.40 |
| navigation | pointerdown presentation delay (ms) | 15 | 755.60 | 965.10 | 215.40 | 1386.00 |
| navigation | pointerdown duration (ms) | 15 | 952.00 | 1376.00 | 296.00 | 1928.00 |
| navigation | pointerenter input delay (ms) | 6 | 74.65 | 104.20 | 17.20 | 129.60 |
| navigation | pointerenter processing (ms) | 6 | 0.00 | 0.30 | 0.00 | 0.60 |
| navigation | pointerenter presentation delay (ms) | 6 | 970.50 | 1158.70 | 302.90 | 1823.80 |
| navigation | pointerenter duration (ms) | 6 | 1044.00 | 1288.00 | 320.00 | 1928.00 |
| navigation | pointerover input delay (ms) | 6 | 73.00 | 103.60 | 16.90 | 129.20 |
| navigation | pointerover processing (ms) | 6 | 0.35 | 0.50 | 0.10 | 0.60 |
| navigation | pointerover presentation delay (ms) | 6 | 970.50 | 1158.70 | 302.90 | 1823.90 |
| navigation | pointerover duration (ms) | 6 | 1044.00 | 1288.00 | 320.00 | 1928.00 |
| navigation | pointerup input delay (ms) | 15 | 373.80 | 430.60 | 93.20 | 685.30 |
| navigation | pointerup processing (ms) | 15 | 0.40 | 0.70 | 0.40 | 2.00 |
| navigation | pointerup presentation delay (ms) | 15 | 557.00 | 857.00 | 188.10 | 1242.00 |
| navigation | pointerup duration (ms) | 15 | 952.00 | 1376.00 | 296.00 | 1928.00 |
| orders | click input delay (ms) | 15 | 463.70 | 599.20 | 109.30 | 798.30 |
| orders | click processing (ms) | 15 | 892.30 | 996.40 | 218.90 | 1350.80 |
| orders | click presentation delay (ms) | 15 | 73.50 | 91.40 | 41.50 | 108.00 |
| orders | click duration (ms) | 15 | 1408.00 | 1800.00 | 432.00 | 1888.00 |
| orders | mousedown input delay (ms) | 15 | 356.50 | 445.90 | 79.60 | 561.20 |
| orders | mousedown processing (ms) | 15 | 0.10 | 0.80 | 0.00 | 2.20 |
| orders | mousedown presentation delay (ms) | 15 | 1122.60 | 1243.50 | 292.30 | 1563.50 |
| orders | mousedown duration (ms) | 15 | 1408.00 | 1800.00 | 432.00 | 1888.00 |
| orders | mouseover input delay (ms) | 6 | 23.30 | 77.00 | 13.20 | 79.50 |
| orders | mouseover processing (ms) | 6 | 0.00 | 0.10 | 0.00 | 0.20 |
| orders | mouseover presentation delay (ms) | 6 | 1390.30 | 1424.30 | 418.80 | 1731.00 |
| orders | mouseover duration (ms) | 6 | 1412.00 | 1504.00 | 432.00 | 1808.00 |
| orders | mouseup input delay (ms) | 15 | 463.70 | 598.40 | 109.20 | 798.30 |
| orders | mouseup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.80 |
| orders | mouseup presentation delay (ms) | 15 | 970.70 | 1083.60 | 260.60 | 1424.30 |
| orders | mouseup duration (ms) | 15 | 1408.00 | 1800.00 | 432.00 | 1888.00 |
| orders | pointerdown input delay (ms) | 15 | 184.30 | 270.20 | 43.00 | 318.30 |
| orders | pointerdown processing (ms) | 15 | 172.20 | 224.90 | 36.60 | 290.30 |
| orders | pointerdown presentation delay (ms) | 15 | 1122.80 | 1243.90 | 292.30 | 1564.70 |
| orders | pointerdown duration (ms) | 15 | 1408.00 | 1800.00 | 432.00 | 1888.00 |
| orders | pointerenter input delay (ms) | 6 | 23.30 | 76.80 | 13.20 | 79.50 |
| orders | pointerenter processing (ms) | 6 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | pointerenter presentation delay (ms) | 6 | 1390.35 | 1424.50 | 418.80 | 1731.60 |
| orders | pointerenter duration (ms) | 6 | 1412.00 | 1504.00 | 432.00 | 1808.00 |
| orders | pointerover input delay (ms) | 6 | 23.05 | 75.00 | 13.00 | 79.30 |
| orders | pointerover processing (ms) | 6 | 0.25 | 1.00 | 0.20 | 1.20 |
| orders | pointerover presentation delay (ms) | 6 | 1390.40 | 1424.50 | 418.80 | 1731.80 |
| orders | pointerover duration (ms) | 6 | 1412.00 | 1504.00 | 432.00 | 1808.00 |
| orders | pointerup input delay (ms) | 15 | 463.30 | 596.40 | 108.70 | 797.80 |
| orders | pointerup processing (ms) | 15 | 0.80 | 2.60 | 0.30 | 6.80 |
| orders | pointerup presentation delay (ms) | 15 | 970.70 | 1084.60 | 260.60 | 1424.30 |
| orders | pointerup duration (ms) | 15 | 1408.00 | 1800.00 | 432.00 | 1888.00 |
| search-three-keys | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.40 |
| search-three-keys | beforeinput presentation delay (ms) | 15 | 224.00 | 336.00 | 88.00 | 432.00 |
| search-three-keys | beforeinput duration (ms) | 15 | 224.00 | 336.00 | 88.00 | 432.00 |
| search-three-keys | input input delay (ms) | 15 | 6.30 | 8.70 | 0.90 | 12.30 |
| search-three-keys | input processing (ms) | 15 | 107.10 | 227.00 | 41.80 | 326.00 |
| search-three-keys | input presentation delay (ms) | 15 | 145.20 | 178.30 | 46.20 | 233.30 |
| search-three-keys | input duration (ms) | 15 | 216.00 | 320.00 | 80.00 | 424.00 |
| search-three-keys | keydown input delay (ms) | 15 | 5.20 | 6.70 | 1.20 | 15.10 |
| search-three-keys | keydown processing (ms) | 15 | 2.50 | 12.00 | 1.40 | 22.70 |
| search-three-keys | keydown presentation delay (ms) | 15 | 218.80 | 339.00 | 93.20 | 436.70 |
| search-three-keys | keydown duration (ms) | 15 | 224.00 | 344.00 | 96.00 | 440.00 |
| search-three-keys | keypress input delay (ms) | 15 | 7.80 | 14.00 | 3.00 | 26.20 |
| search-three-keys | keypress processing (ms) | 15 | 123.70 | 229.50 | 56.50 | 344.80 |
| search-three-keys | keypress presentation delay (ms) | 15 | 141.10 | 180.40 | 46.00 | 231.40 |
| search-three-keys | keypress duration (ms) | 15 | 224.00 | 344.00 | 96.00 | 440.00 |
| search-three-keys | keyup input delay (ms) | 15 | 134.30 | 295.30 | 9.10 | 439.80 |
| search-three-keys | keyup processing (ms) | 15 | 0.20 | 0.40 | 0.00 | 0.90 |
| search-three-keys | keyup presentation delay (ms) | 15 | 138.00 | 228.80 | 0.00 | 437.90 |
| search-three-keys | keyup duration (ms) | 15 | 184.00 | 376.00 | 24.00 | 856.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.30 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 2824.00 | 3360.00 | 1248.00 | 5008.00 |
| search | beforeinput duration (ms) | 15 | 2824.00 | 3360.00 | 1248.00 | 5008.00 |
| search | input input delay (ms) | 15 | 1.10 | 2.40 | 0.90 | 10.90 |
| search | input processing (ms) | 15 | 870.50 | 1261.60 | 277.80 | 1592.10 |
| search | input presentation delay (ms) | 15 | 1735.70 | 2431.80 | 937.70 | 3414.80 |
| search | input duration (ms) | 15 | 2816.00 | 3360.00 | 1240.00 | 5008.00 |
| search | keydown input delay (ms) | 15 | 0.50 | 2.30 | 0.30 | 3.60 |
| search | keydown processing (ms) | 15 | 2.20 | 10.80 | 0.60 | 20.90 |
| search | keydown presentation delay (ms) | 15 | 2820.30 | 3362.80 | 1253.80 | 5005.90 |
| search | keydown duration (ms) | 15 | 2824.00 | 3384.00 | 1256.00 | 5008.00 |
| search | keypress input delay (ms) | 15 | 3.40 | 13.20 | 1.40 | 22.00 |
| search | keypress processing (ms) | 15 | 2340.40 | 3028.90 | 1014.30 | 4325.10 |
| search | keypress presentation delay (ms) | 15 | 425.50 | 694.60 | 172.10 | 982.20 |
| search | keypress duration (ms) | 15 | 2824.00 | 3384.00 | 1256.00 | 5008.00 |
| search | keyup input delay (ms) | 15 | 0.60 | 5.90 | 0.20 | 260.20 |
| search | keyup processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.30 |
| search | keyup presentation delay (ms) | 15 | 423.30 | 690.70 | 3.80 | 977.90 |
| search | keyup duration (ms) | 15 | 424.00 | 696.00 | 208.00 | 984.00 |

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

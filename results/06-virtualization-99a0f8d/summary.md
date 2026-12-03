# Measurement summary

- gitSha: 99a0f8d6b617a188738f95a6292a0d395ba60a77
- date: 2026-12-03T14:52:59.722Z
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
| category | 32.00 (24.00–32.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| navigation | 48.00 (40.00–96.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| orders | 56.00 (48.00–56.00) | 2467.00 (2365.00–2661.00) | 3.00 (2.00–3.00) |
| search-three-keys | 16.00 (16.00–16.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |
| search | 32.00 (32.00–40.00) | 0.00 (0.00–0.00) | 0.00 (0.00–0.00) |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category | Slowest observed interaction (ms) | 15 | 32.00 | 32.00 | 24.00 | 32.00 |
| navigation | Slowest observed interaction (ms) | 15 | 48.00 | 48.00 | 40.00 | 96.00 |
| orders | Slowest observed interaction (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | Slowest observed interaction (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search | Slowest observed interaction (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics | Lighthouse performance (0-100) | 7 | 69.00 | 69.00 | 68.00 | 69.00 |
| analytics | first-contentful-paint | 7 | 3152.01 | 3152.22 | 3151.59 | 3152.64 |
| analytics | largest-contentful-paint | 7 | 9411.43 | 9417.96 | 9409.22 | 9418.67 |
| analytics | speed-index | 7 | 3152.01 | 3152.22 | 3151.59 | 3152.64 |
| analytics | total-blocking-time | 7 | 59.00 | 64.00 | 56.00 | 66.00 |
| analytics | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics | total-byte-weight | 7 | 1690589.00 | 1690589.00 | 1690589.00 | 1690589.00 |
| analytics | dom-size | 7 | 41.00 | 41.00 | 41.00 | 41.00 |
| analytics | mainthread-work-breakdown | 7 | 427.00 | 428.91 | 422.46 | 436.88 |
| analytics | interactive | 7 | 9411.43 | 9417.96 | 9409.22 | 9418.67 |
| dashboard | Lighthouse performance (0-100) | 7 | 87.00 | 87.00 | 87.00 | 87.00 |
| dashboard | first-contentful-paint | 7 | 3152.11 | 3153.05 | 3152.03 | 3153.20 |
| dashboard | largest-contentful-paint | 7 | 3152.11 | 3153.05 | 3152.03 | 3153.20 |
| dashboard | speed-index | 7 | 3152.11 | 3153.05 | 3152.03 | 3153.20 |
| dashboard | total-blocking-time | 7 | 53.00 | 58.00 | 46.00 | 60.00 |
| dashboard | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard | total-byte-weight | 7 | 435724.00 | 435724.00 | 435724.00 | 435724.00 |
| dashboard | dom-size | 7 | 42.00 | 42.00 | 42.00 | 42.00 |
| dashboard | mainthread-work-breakdown | 7 | 366.94 | 377.40 | 354.38 | 378.25 |
| dashboard | interactive | 7 | 3255.08 | 3260.06 | 3249.05 | 3262.11 |
| products | Lighthouse performance (0-100) | 7 | 68.00 | 68.00 | 68.00 | 68.00 |
| products | first-contentful-paint | 7 | 3152.07 | 3294.90 | 3151.94 | 3297.09 |
| products | largest-contentful-paint | 7 | 9449.01 | 9449.96 | 9445.85 | 9449.99 |
| products | speed-index | 7 | 3152.07 | 3294.90 | 3151.94 | 3297.09 |
| products | total-blocking-time | 7 | 96.00 | 97.00 | 93.00 | 97.00 |
| products | cumulative-layout-shift | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products | total-byte-weight | 7 | 1660775.00 | 1660775.00 | 1660775.00 | 1660775.00 |
| products | dom-size | 7 | 147.00 | 147.00 | 147.00 | 147.00 |
| products | mainthread-work-breakdown | 7 | 571.32 | 575.91 | 561.96 | 586.47 |
| products | interactive | 7 | 9449.01 | 9449.96 | 9445.85 | 9449.99 |
| category | Benchmark target to ready frame (ms) | 15 | 29.70 | 31.00 | 24.20 | 34.40 |
| category | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Benchmark target to ready frame (ms) | 15 | 41.70 | 44.10 | 39.30 | 89.90 |
| navigation | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | Benchmark target to ready frame (ms) | 15 | 2767.50 | 2929.40 | 2532.30 | 3060.60 |
| orders | Long task count | 15 | 3.00 | 3.00 | 2.00 | 3.00 |
| orders | Action-window blocking (ms) | 15 | 2467.00 | 2565.00 | 2365.00 | 2661.00 |
| search-three-keys | Benchmark target to ready frame (ms) | 15 | 138.40 | 139.90 | 131.60 | 143.70 |
| search-three-keys | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-three-keys | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Benchmark target to ready frame (ms) | 15 | 34.00 | 35.60 | 28.10 | 39.80 |
| search | Long task count | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | Action-window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| chunk-2VMXMS7J.js | Raw bytes | 1 | 661.00 | 661.00 | 661.00 | 661.00 |
| chunk-2VMXMS7J.js | Gzip bytes | 1 | 370.00 | 370.00 | 370.00 | 370.00 |
| main-GPXGSQU2.js | Raw bytes | 1 | 392199.00 | 392199.00 | 392199.00 | 392199.00 |
| main-GPXGSQU2.js | Gzip bytes | 1 | 115139.00 | 115139.00 | 115139.00 | 115139.00 |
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
| category | keydown input delay (ms) | 15 | 0.50 | 0.50 | 0.30 | 0.70 |
| category | keydown processing (ms) | 15 | 20.20 | 20.80 | 18.70 | 22.40 |
| category | keydown presentation delay (ms) | 15 | 10.70 | 11.30 | 2.70 | 12.20 |
| category | keydown duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 32.00 |
| navigation | click input delay (ms) | 15 | 7.10 | 7.50 | 6.30 | 8.80 |
| navigation | click processing (ms) | 15 | 22.10 | 24.10 | 19.70 | 28.50 |
| navigation | click presentation delay (ms) | 15 | 19.00 | 20.10 | 13.30 | 58.70 |
| navigation | click duration (ms) | 15 | 48.00 | 48.00 | 40.00 | 96.00 |
| navigation | mousedown input delay (ms) | 15 | 5.90 | 6.20 | 5.40 | 7.00 |
| navigation | mousedown processing (ms) | 15 | 0.00 | 0.20 | 0.00 | 0.20 |
| navigation | mousedown presentation delay (ms) | 15 | 42.00 | 42.50 | 34.10 | 89.00 |
| navigation | mousedown duration (ms) | 15 | 48.00 | 48.00 | 40.00 | 96.00 |
| navigation | mouseover input delay (ms) | 4 | 1.80 | 1.90 | 1.70 | 1.90 |
| navigation | mouseover processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | mouseover presentation delay (ms) | 4 | 46.20 | 46.30 | 46.10 | 46.30 |
| navigation | mouseover duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | mouseup input delay (ms) | 15 | 7.10 | 7.50 | 6.30 | 8.60 |
| navigation | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| navigation | mouseup presentation delay (ms) | 15 | 40.90 | 41.30 | 33.00 | 87.30 |
| navigation | mouseup duration (ms) | 15 | 48.00 | 48.00 | 40.00 | 96.00 |
| navigation | pointerdown input delay (ms) | 15 | 3.20 | 3.60 | 2.80 | 3.70 |
| navigation | pointerdown processing (ms) | 15 | 2.60 | 2.70 | 2.30 | 4.00 |
| navigation | pointerdown presentation delay (ms) | 15 | 42.10 | 42.60 | 34.30 | 89.00 |
| navigation | pointerdown duration (ms) | 15 | 48.00 | 48.00 | 40.00 | 96.00 |
| navigation | pointerenter input delay (ms) | 4 | 1.80 | 1.90 | 1.70 | 1.90 |
| navigation | pointerenter processing (ms) | 4 | 0.00 | 0.00 | 0.00 | 0.00 |
| navigation | pointerenter presentation delay (ms) | 4 | 46.20 | 46.30 | 46.10 | 46.30 |
| navigation | pointerenter duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerover input delay (ms) | 4 | 1.45 | 1.50 | 1.40 | 1.70 |
| navigation | pointerover processing (ms) | 4 | 0.25 | 0.30 | 0.20 | 0.40 |
| navigation | pointerover presentation delay (ms) | 4 | 46.20 | 46.30 | 46.10 | 46.40 |
| navigation | pointerover duration (ms) | 4 | 48.00 | 48.00 | 48.00 | 48.00 |
| navigation | pointerup input delay (ms) | 15 | 6.70 | 7.10 | 6.10 | 8.10 |
| navigation | pointerup processing (ms) | 15 | 0.30 | 0.40 | 0.20 | 0.50 |
| navigation | pointerup presentation delay (ms) | 15 | 40.90 | 41.30 | 33.00 | 87.40 |
| navigation | pointerup duration (ms) | 15 | 48.00 | 48.00 | 40.00 | 96.00 |
| orders | click input delay (ms) | 15 | 7.10 | 7.40 | 6.50 | 8.20 |
| orders | click processing (ms) | 15 | 21.30 | 21.90 | 19.20 | 22.50 |
| orders | click presentation delay (ms) | 15 | 25.70 | 27.80 | 18.40 | 29.90 |
| orders | click duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders | mousedown input delay (ms) | 15 | 6.00 | 6.20 | 5.50 | 7.10 |
| orders | mousedown processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| orders | mousedown presentation delay (ms) | 15 | 48.90 | 50.00 | 41.80 | 50.50 |
| orders | mousedown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders | mouseover input delay (ms) | 3 | 1.70 | 1.70 | 1.60 | 1.70 |
| orders | mouseover processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | mouseover presentation delay (ms) | 3 | 54.30 | 54.40 | 54.30 | 54.40 |
| orders | mouseover duration (ms) | 3 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders | mouseup input delay (ms) | 15 | 7.10 | 7.30 | 6.50 | 8.20 |
| orders | mouseup processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.20 |
| orders | mouseup presentation delay (ms) | 15 | 47.80 | 48.90 | 40.60 | 49.50 |
| orders | mouseup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders | pointerdown input delay (ms) | 15 | 3.40 | 3.60 | 3.00 | 4.50 |
| orders | pointerdown processing (ms) | 15 | 2.60 | 2.70 | 2.10 | 3.10 |
| orders | pointerdown presentation delay (ms) | 15 | 48.90 | 50.00 | 41.80 | 50.60 |
| orders | pointerdown duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| orders | pointerenter input delay (ms) | 3 | 1.70 | 1.70 | 1.60 | 1.70 |
| orders | pointerenter processing (ms) | 3 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders | pointerenter presentation delay (ms) | 3 | 54.30 | 54.40 | 54.30 | 54.40 |
| orders | pointerenter duration (ms) | 3 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders | pointerover input delay (ms) | 3 | 1.40 | 1.50 | 1.30 | 1.50 |
| orders | pointerover processing (ms) | 3 | 0.20 | 0.40 | 0.20 | 0.40 |
| orders | pointerover presentation delay (ms) | 3 | 54.30 | 54.40 | 54.30 | 54.40 |
| orders | pointerover duration (ms) | 3 | 56.00 | 56.00 | 56.00 | 56.00 |
| orders | pointerup input delay (ms) | 15 | 6.80 | 7.00 | 6.20 | 7.80 |
| orders | pointerup processing (ms) | 15 | 0.30 | 0.40 | 0.20 | 0.40 |
| orders | pointerup presentation delay (ms) | 15 | 47.80 | 48.90 | 40.70 | 49.50 |
| orders | pointerup duration (ms) | 15 | 56.00 | 56.00 | 48.00 | 56.00 |
| search-three-keys | beforeinput input delay (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.10 |
| search-three-keys | beforeinput processing (ms) | 11 | 0.00 | 0.00 | 0.00 | 0.20 |
| search-three-keys | beforeinput presentation delay (ms) | 11 | 16.00 | 16.00 | 15.90 | 16.00 |
| search-three-keys | beforeinput duration (ms) | 11 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | input input delay (ms) | 9 | 1.20 | 1.30 | 0.70 | 1.60 |
| search-three-keys | input processing (ms) | 9 | 4.20 | 4.20 | 3.90 | 5.40 |
| search-three-keys | input presentation delay (ms) | 9 | 10.90 | 11.40 | 10.10 | 12.10 |
| search-three-keys | input duration (ms) | 9 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | keydown input delay (ms) | 15 | 0.50 | 0.50 | 0.40 | 0.60 |
| search-three-keys | keydown processing (ms) | 15 | 1.90 | 2.20 | 1.50 | 2.40 |
| search-three-keys | keydown presentation delay (ms) | 15 | 13.80 | 15.60 | 13.20 | 15.90 |
| search-three-keys | keydown duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | keypress input delay (ms) | 15 | 2.40 | 2.70 | 2.00 | 2.80 |
| search-three-keys | keypress processing (ms) | 15 | 7.00 | 7.40 | 6.60 | 8.50 |
| search-three-keys | keypress presentation delay (ms) | 15 | 6.70 | 9.90 | 5.50 | 10.50 |
| search-three-keys | keypress duration (ms) | 15 | 16.00 | 16.00 | 16.00 | 16.00 |
| search-three-keys | keyup input delay (ms) | 4 | 0.60 | 1.10 | 0.00 | 2.60 |
| search-three-keys | keyup processing (ms) | 4 | 0.05 | 0.10 | 0.00 | 0.10 |
| search-three-keys | keyup presentation delay (ms) | 4 | 15.80 | 15.90 | 13.40 | 15.90 |
| search-three-keys | keyup duration (ms) | 4 | 16.00 | 16.00 | 16.00 | 16.00 |
| search | beforeinput input delay (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.10 |
| search | beforeinput processing (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | beforeinput presentation delay (ms) | 15 | 32.00 | 32.00 | 31.90 | 40.00 |
| search | beforeinput duration (ms) | 15 | 32.00 | 32.00 | 32.00 | 40.00 |
| search | input input delay (ms) | 15 | 1.10 | 1.20 | 0.90 | 1.60 |
| search | input processing (ms) | 15 | 14.70 | 15.30 | 13.00 | 17.20 |
| search | input presentation delay (ms) | 15 | 15.90 | 16.40 | 8.00 | 17.30 |
| search | input duration (ms) | 15 | 32.00 | 32.00 | 24.00 | 32.00 |
| search | keydown input delay (ms) | 15 | 0.60 | 0.60 | 0.40 | 0.70 |
| search | keydown processing (ms) | 15 | 1.80 | 1.90 | 1.50 | 2.40 |
| search | keydown presentation delay (ms) | 15 | 30.00 | 37.00 | 29.40 | 37.80 |
| search | keydown duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | keypress input delay (ms) | 15 | 2.30 | 2.50 | 2.00 | 3.00 |
| search | keypress processing (ms) | 15 | 22.50 | 22.90 | 21.60 | 25.30 |
| search | keypress presentation delay (ms) | 15 | 8.00 | 13.50 | 6.70 | 15.20 |
| search | keypress duration (ms) | 15 | 32.00 | 40.00 | 32.00 | 40.00 |
| search | keyup input delay (ms) | 2 | 0.65 | 0.80 | 0.50 | 0.80 |
| search | keyup processing (ms) | 2 | 0.00 | 0.00 | 0.00 | 0.00 |
| search | keyup presentation delay (ms) | 2 | 15.35 | 15.50 | 15.20 | 15.50 |
| search | keyup duration (ms) | 2 | 16.00 | 16.00 | 16.00 | 16.00 |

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

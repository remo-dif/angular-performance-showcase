# Orders grid benchmark

- gitSha: 2d17c7ff221b37a0e4388ce3f46fc9fb8917df48
- date: 2026-12-23T11:33:27.187Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- ordersGridBenchmark: true
- httpCompression: br
- dataSource: api
- apiBrotliQuality: 6
- buildMs: 19553.475300000002
- brotliQuality: 11
- brotliPreparationMs: 11283.783799999997
- brotliOriginalBytes: 5109898
- brotliEncodedBytes: 678748
- serverPreparationMs: 243.75370000000112
- brotliBuildHits: 417
- brotliRuntimeFallbacks: 0

Scroll-last measures from a programmatic scroll to the end of the current page until the last record intersects the viewport and the next animation-frame callback.
Both variants use 50-record server pages and the same API. Each pair uses a fresh browser context per mode, with a second document for the warm visit. Next and Previous are measured from pointerdown to the next animation-frame callback with the correct first record and total. Window blocking sums long-task portions beyond 50 ms intersecting the measurement window. It is not Lighthouse TBT.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| table-cold-initial | Ready frame (ms) | 15 | 1643.60 | 1655.60 | 1632.00 | 1670.00 |
| table-cold-initial | Total transfer bytes | 15 | 106583.00 | 106583.00 | 106583.00 | 106583.00 |
| table-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| table-cold-initial | JS/CSS transfer bytes | 15 | 103511.00 | 103511.00 | 103511.00 | 103511.00 |
| table-cold-initial | JS/CSS decoded bytes | 15 | 358318.00 | 358318.00 | 358318.00 | 358318.00 |
| table-cold-initial | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-cold-initial | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| table-cold-initial | Window blocking (ms) | 15 | 186.00 | 190.00 | 168.00 | 203.00 |
| table-cold-next | Ready frame (ms) | 15 | 209.50 | 212.70 | 201.70 | 228.20 |
| table-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| table-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| table-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-cold-next | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Ready frame (ms) | 15 | 20.00 | 20.90 | 16.90 | 25.30 |
| table-cold-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-cold-previous | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-cold-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | Ready frame (ms) | 15 | 20.90 | 22.30 | 13.00 | 27.40 |
| table-cold-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | DOM elements | 15 | 171.00 | 171.00 | 171.00 | 171.00 |
| table-cold-scrollLast | Rendered rows | 15 | 11.00 | 11.00 | 11.00 | 11.00 |
| table-cold-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | Ready frame (ms) | 15 | 1141.20 | 1150.70 | 970.10 | 1198.30 |
| table-warm-initial | Total transfer bytes | 15 | 2272.00 | 2272.00 | 2272.00 | 2272.00 |
| table-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | JS/CSS decoded bytes | 15 | 358318.00 | 358318.00 | 358318.00 | 358318.00 |
| table-warm-initial | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-warm-initial | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | Long tasks | 15 | 5.00 | 5.00 | 4.00 | 5.00 |
| table-warm-initial | Window blocking (ms) | 15 | 411.00 | 441.00 | 310.00 | 489.00 |
| table-warm-next | Ready frame (ms) | 15 | 226.70 | 233.00 | 199.60 | 248.80 |
| table-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-warm-next | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Ready frame (ms) | 15 | 27.90 | 34.20 | 18.90 | 35.00 |
| table-warm-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-warm-previous | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-warm-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | Ready frame (ms) | 15 | 21.50 | 23.10 | 18.70 | 29.00 |
| table-warm-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | DOM elements | 15 | 171.00 | 171.00 | 171.00 | 171.00 |
| table-warm-scrollLast | Rendered rows | 15 | 11.00 | 11.00 | 11.00 | 11.00 |
| table-warm-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Ready frame (ms) | 15 | 2886.50 | 2892.40 | 2852.40 | 3228.50 |
| grid-cold-initial | Total transfer bytes | 15 | 302749.00 | 302749.00 | 302749.00 | 302749.00 |
| grid-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| grid-cold-initial | JS/CSS transfer bytes | 15 | 299677.00 | 299677.00 | 299677.00 | 299677.00 |
| grid-cold-initial | JS/CSS decoded bytes | 15 | 1227485.00 | 1227485.00 | 1227485.00 | 1227485.00 |
| grid-cold-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 3.00 | 6.00 |
| grid-cold-initial | Window blocking (ms) | 15 | 369.00 | 382.00 | 352.00 | 659.00 |
| grid-cold-next | Ready frame (ms) | 15 | 296.60 | 301.90 | 262.90 | 343.40 |
| grid-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | Long tasks | 15 | 0.00 | 1.00 | 0.00 | 1.00 |
| grid-cold-next | Window blocking (ms) | 15 | 0.00 | 1.00 | 0.00 | 16.00 |
| grid-cold-previous | Ready frame (ms) | 15 | 42.10 | 46.90 | 27.00 | 50.90 |
| grid-cold-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-previous | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | Ready frame (ms) | 15 | 60.30 | 62.20 | 44.80 | 66.50 |
| grid-cold-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-scrollLast | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | Long tasks | 15 | 0.00 | 1.00 | 0.00 | 1.00 |
| grid-cold-scrollLast | Window blocking (ms) | 15 | 0.00 | 1.00 | 0.00 | 3.00 |
| grid-warm-initial | Ready frame (ms) | 15 | 1586.50 | 1635.50 | 1485.30 | 1664.10 |
| grid-warm-initial | Total transfer bytes | 15 | 2272.00 | 2272.00 | 2272.00 | 2272.00 |
| grid-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-initial | JS/CSS decoded bytes | 15 | 1227485.00 | 1227485.00 | 1227485.00 | 1227485.00 |
| grid-warm-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | Long tasks | 15 | 4.00 | 5.00 | 4.00 | 6.00 |
| grid-warm-initial | Window blocking (ms) | 15 | 763.00 | 799.00 | 674.00 | 835.00 |
| grid-warm-next | Ready frame (ms) | 15 | 290.90 | 293.40 | 262.10 | 313.50 |
| grid-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 3.00 |
| grid-warm-previous | Ready frame (ms) | 15 | 48.80 | 56.70 | 30.40 | 64.50 |
| grid-warm-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-previous | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 2.00 |
| grid-warm-scrollLast | Ready frame (ms) | 15 | 57.10 | 58.30 | 28.20 | 68.10 |
| grid-warm-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-scrollLast | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | Long tasks | 15 | 0.00 | 1.00 | 0.00 | 1.00 |
| grid-warm-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 10.00 |

- 15/15 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

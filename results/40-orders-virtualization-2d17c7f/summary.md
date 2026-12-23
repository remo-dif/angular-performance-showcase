# Orders grid benchmark

- gitSha: 2d17c7ff221b37a0e4388ce3f46fc9fb8917df48
- date: 2026-12-23T11:18:28.242Z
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
- buildMs: 15725.0811
- brotliQuality: 11
- brotliPreparationMs: 8872.6433
- brotliOriginalBytes: 5109898
- brotliEncodedBytes: 678748
- serverPreparationMs: 212.1218000000008
- brotliBuildHits: 417
- brotliRuntimeFallbacks: 0

Scroll-last measures from a programmatic scroll to the end of the current page until the last record intersects the viewport and the next animation-frame callback.
Both variants use 50-record server pages and the same API. Each pair uses a fresh browser context per mode, with a second document for the warm visit. Next and Previous are measured from pointerdown to the next animation-frame callback with the correct first record and total. Window blocking sums long-task portions beyond 50 ms intersecting the measurement window. It is not Lighthouse TBT.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| table-cold-initial | Ready frame (ms) | 15 | 1642.50 | 1706.00 | 1622.70 | 1765.60 |
| table-cold-initial | Total transfer bytes | 15 | 106583.00 | 106583.00 | 106583.00 | 106583.00 |
| table-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| table-cold-initial | JS/CSS transfer bytes | 15 | 103511.00 | 103511.00 | 103511.00 | 103511.00 |
| table-cold-initial | JS/CSS decoded bytes | 15 | 358318.00 | 358318.00 | 358318.00 | 358318.00 |
| table-cold-initial | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-cold-initial | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| table-cold-initial | Window blocking (ms) | 15 | 197.00 | 223.00 | 174.00 | 281.00 |
| table-cold-next | Ready frame (ms) | 15 | 207.10 | 211.70 | 192.60 | 213.70 |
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
| table-cold-previous | Ready frame (ms) | 15 | 19.40 | 23.20 | 13.90 | 24.60 |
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
| table-cold-scrollLast | Ready frame (ms) | 15 | 14.80 | 16.40 | 12.30 | 69.40 |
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
| table-warm-initial | Ready frame (ms) | 15 | 1025.50 | 1105.90 | 937.50 | 1245.80 |
| table-warm-initial | Total transfer bytes | 15 | 2272.00 | 2272.00 | 2272.00 | 2272.00 |
| table-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | JS/CSS decoded bytes | 15 | 358318.00 | 358318.00 | 358318.00 | 358318.00 |
| table-warm-initial | DOM elements | 15 | 180.00 | 180.00 | 180.00 | 180.00 |
| table-warm-initial | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| table-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | Long tasks | 15 | 4.00 | 4.00 | 3.00 | 5.00 |
| table-warm-initial | Window blocking (ms) | 15 | 359.00 | 420.00 | 273.00 | 539.00 |
| table-warm-next | Ready frame (ms) | 15 | 211.40 | 219.90 | 195.60 | 237.80 |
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
| table-warm-previous | Ready frame (ms) | 15 | 23.80 | 29.80 | 14.80 | 31.40 |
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
| table-warm-scrollLast | Ready frame (ms) | 15 | 16.10 | 21.80 | 11.80 | 34.40 |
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
| grid-cold-initial | Ready frame (ms) | 15 | 2899.60 | 2937.20 | 2824.80 | 3002.70 |
| grid-cold-initial | Total transfer bytes | 15 | 302749.00 | 302749.00 | 302749.00 | 302749.00 |
| grid-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| grid-cold-initial | JS/CSS transfer bytes | 15 | 299677.00 | 299677.00 | 299677.00 | 299677.00 |
| grid-cold-initial | JS/CSS decoded bytes | 15 | 1227485.00 | 1227485.00 | 1227485.00 | 1227485.00 |
| grid-cold-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 3.00 | 4.00 |
| grid-cold-initial | Window blocking (ms) | 15 | 401.00 | 428.00 | 342.00 | 453.00 |
| grid-cold-next | Ready frame (ms) | 15 | 253.50 | 264.40 | 231.70 | 294.10 |
| grid-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-cold-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 17.00 |
| grid-cold-previous | Ready frame (ms) | 15 | 31.20 | 44.60 | 24.30 | 57.80 |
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
| grid-cold-scrollLast | Ready frame (ms) | 15 | 34.20 | 50.80 | 26.70 | 64.30 |
| grid-cold-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-scrollLast | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-cold-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 4.00 |
| grid-warm-initial | Ready frame (ms) | 15 | 1336.00 | 1412.30 | 1247.30 | 1669.90 |
| grid-warm-initial | Total transfer bytes | 15 | 2272.00 | 2272.00 | 2272.00 | 2272.00 |
| grid-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-initial | JS/CSS decoded bytes | 15 | 1227485.00 | 1227485.00 | 1227485.00 | 1227485.00 |
| grid-warm-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | Long tasks | 15 | 4.00 | 4.00 | 3.00 | 5.00 |
| grid-warm-initial | Window blocking (ms) | 15 | 563.00 | 608.00 | 490.00 | 864.00 |
| grid-warm-next | Ready frame (ms) | 15 | 256.10 | 267.40 | 241.30 | 333.90 |
| grid-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 16.00 |
| grid-warm-previous | Ready frame (ms) | 15 | 31.40 | 44.80 | 25.70 | 52.30 |
| grid-warm-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-previous | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | Ready frame (ms) | 15 | 39.50 | 52.40 | 28.90 | 72.90 |
| grid-warm-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-scrollLast | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-warm-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 11.00 |

- 15/15 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

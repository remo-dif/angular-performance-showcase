# Orders grid benchmark

- gitSha: 9bb83a6e5b27f39fec6111893f6dc9c8fcb2c1a4
- date: 2026-12-23T10:57:53.819Z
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
- buildMs: 16283.457300000002
- brotliQuality: 11
- brotliPreparationMs: 9665.380000000001
- brotliOriginalBytes: 5105640
- brotliEncodedBytes: 677169
- serverPreparationMs: 200.76949999999488
- brotliBuildHits: 416
- brotliRuntimeFallbacks: 0

Both variants use 50-record server pages and the same API. Each pair uses a fresh browser context per mode, with a second document for the warm visit. Next and Previous are measured from pointerdown to the next animation-frame callback with the correct first record and total. Window blocking sums long-task portions beyond 50 ms intersecting the measurement window. It is not Lighthouse TBT.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| table-cold-initial | Ready frame (ms) | 15 | 1580.80 | 1604.50 | 1558.40 | 1628.60 |
| table-cold-initial | Total transfer bytes | 15 | 98473.00 | 98473.00 | 98473.00 | 98473.00 |
| table-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| table-cold-initial | JS/CSS transfer bytes | 15 | 95402.00 | 95402.00 | 95402.00 | 95402.00 |
| table-cold-initial | JS/CSS decoded bytes | 15 | 328808.00 | 328808.00 | 328808.00 | 328808.00 |
| table-cold-initial | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-cold-initial | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-initial | Long tasks | 15 | 2.00 | 3.00 | 2.00 | 4.00 |
| table-cold-initial | Window blocking (ms) | 15 | 176.00 | 186.00 | 145.00 | 198.00 |
| table-cold-next | Ready frame (ms) | 15 | 207.00 | 212.30 | 200.80 | 226.50 |
| table-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| table-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| table-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-cold-next | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Ready frame (ms) | 15 | 203.90 | 209.60 | 197.10 | 223.60 |
| table-cold-previous | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-cold-previous | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-cold-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-cold-previous | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-previous | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-previous | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | Ready frame (ms) | 15 | 959.10 | 990.20 | 869.10 | 1266.90 |
| table-warm-initial | Total transfer bytes | 15 | 2271.00 | 2271.00 | 2271.00 | 2271.00 |
| table-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | JS/CSS decoded bytes | 15 | 328808.00 | 328808.00 | 328808.00 | 328808.00 |
| table-warm-initial | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-warm-initial | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | Long tasks | 15 | 4.00 | 4.00 | 2.00 | 4.00 |
| table-warm-initial | Window blocking (ms) | 15 | 266.00 | 312.00 | 207.00 | 514.00 |
| table-warm-next | Ready frame (ms) | 15 | 218.80 | 237.70 | 202.40 | 249.90 |
| table-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-warm-next | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Ready frame (ms) | 15 | 211.70 | 232.20 | 198.60 | 243.50 |
| table-warm-previous | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-previous | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-warm-previous | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-previous | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-previous | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Ready frame (ms) | 15 | 2854.40 | 2871.90 | 2814.50 | 3098.30 |
| grid-cold-initial | Total transfer bytes | 15 | 302718.00 | 302718.00 | 302718.00 | 302718.00 |
| grid-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| grid-cold-initial | JS/CSS transfer bytes | 15 | 299647.00 | 299647.00 | 299647.00 | 299647.00 |
| grid-cold-initial | JS/CSS decoded bytes | 15 | 1226784.00 | 1226784.00 | 1226784.00 | 1226784.00 |
| grid-cold-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 3.00 | 5.00 |
| grid-cold-initial | Window blocking (ms) | 15 | 354.00 | 362.00 | 318.00 | 399.00 |
| grid-cold-next | Ready frame (ms) | 15 | 258.60 | 278.90 | 238.00 | 314.40 |
| grid-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-cold-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 26.00 |
| grid-cold-previous | Ready frame (ms) | 15 | 27.70 | 36.10 | 22.10 | 45.30 |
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
| grid-warm-initial | Ready frame (ms) | 15 | 1284.50 | 1398.70 | 1167.80 | 1603.40 |
| grid-warm-initial | Total transfer bytes | 15 | 2271.00 | 2271.00 | 2271.00 | 2271.00 |
| grid-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-initial | JS/CSS decoded bytes | 15 | 1226784.00 | 1226784.00 | 1226784.00 | 1226784.00 |
| grid-warm-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | Long tasks | 15 | 4.00 | 4.00 | 3.00 | 4.00 |
| grid-warm-initial | Window blocking (ms) | 15 | 498.00 | 588.00 | 406.00 | 811.00 |
| grid-warm-next | Ready frame (ms) | 15 | 254.00 | 279.00 | 239.00 | 296.20 |
| grid-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 12.00 |
| grid-warm-previous | Ready frame (ms) | 15 | 29.40 | 40.80 | 21.40 | 60.50 |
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

- 15/15 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

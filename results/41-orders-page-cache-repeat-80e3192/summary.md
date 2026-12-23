# Orders grid benchmark

- gitSha: 80e31925d5f7d41a429d96acc004ddecadbb28e9
- date: 2026-12-23T11:29:55.799Z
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
- buildMs: 25056.7269
- brotliQuality: 11
- brotliPreparationMs: 13146.082900000001
- brotliOriginalBytes: 5106637
- brotliEncodedBytes: 677368
- serverPreparationMs: 308.31890000000203
- brotliBuildHits: 416
- brotliRuntimeFallbacks: 0

Both variants use 50-record server pages and the same API. Each pair uses a fresh browser context per mode, with a second document for the warm visit. Next and Previous are measured from pointerdown to the next animation-frame callback with the correct first record and total. Window blocking sums long-task portions beyond 50 ms intersecting the measurement window. It is not Lighthouse TBT.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| table-cold-initial | Ready frame (ms) | 15 | 1584.40 | 1594.00 | 1537.40 | 1723.30 |
| table-cold-initial | Total transfer bytes | 15 | 99189.00 | 99189.00 | 99189.00 | 99189.00 |
| table-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| table-cold-initial | JS/CSS transfer bytes | 15 | 96117.00 | 96117.00 | 96117.00 | 96117.00 |
| table-cold-initial | JS/CSS decoded bytes | 15 | 330034.00 | 330034.00 | 330034.00 | 330034.00 |
| table-cold-initial | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-cold-initial | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-initial | Long tasks | 15 | 2.00 | 2.00 | 2.00 | 3.00 |
| table-cold-initial | Window blocking (ms) | 15 | 173.00 | 175.00 | 161.00 | 313.00 |
| table-cold-next | Ready frame (ms) | 15 | 210.40 | 217.50 | 201.10 | 225.80 |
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
| table-cold-previous | Ready frame (ms) | 15 | 29.10 | 32.10 | 26.60 | 39.20 |
| table-cold-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-cold-previous | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | Ready frame (ms) | 15 | 940.70 | 980.30 | 852.20 | 1334.80 |
| table-warm-initial | Total transfer bytes | 15 | 2272.00 | 2272.00 | 2272.00 | 2272.00 |
| table-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | JS/CSS decoded bytes | 15 | 330034.00 | 330034.00 | 330034.00 | 330034.00 |
| table-warm-initial | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-warm-initial | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | Long tasks | 15 | 4.00 | 4.00 | 3.00 | 5.00 |
| table-warm-initial | Window blocking (ms) | 15 | 281.00 | 327.00 | 193.00 | 596.00 |
| table-warm-next | Ready frame (ms) | 15 | 240.10 | 245.60 | 232.30 | 251.10 |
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
| table-warm-previous | Ready frame (ms) | 15 | 53.00 | 59.20 | 33.60 | 68.40 |
| table-warm-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | DOM elements | 15 | 518.00 | 518.00 | 518.00 | 518.00 |
| table-warm-previous | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Ready frame (ms) | 15 | 2874.50 | 2893.50 | 2858.10 | 3435.90 |
| grid-cold-initial | Total transfer bytes | 15 | 302643.00 | 302643.00 | 302643.00 | 302643.00 |
| grid-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| grid-cold-initial | JS/CSS transfer bytes | 15 | 299571.00 | 299571.00 | 299571.00 | 299571.00 |
| grid-cold-initial | JS/CSS decoded bytes | 15 | 1226726.00 | 1226726.00 | 1226726.00 | 1226726.00 |
| grid-cold-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 3.00 | 5.00 |
| grid-cold-initial | Window blocking (ms) | 15 | 366.00 | 376.00 | 356.00 | 966.00 |
| grid-cold-next | Ready frame (ms) | 15 | 291.80 | 309.70 | 256.80 | 358.50 |
| grid-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-cold-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | Long tasks | 15 | 0.00 | 1.00 | 0.00 | 1.00 |
| grid-cold-next | Window blocking (ms) | 15 | 0.00 | 7.00 | 0.00 | 29.00 |
| grid-cold-previous | Ready frame (ms) | 15 | 47.50 | 51.60 | 36.30 | 57.20 |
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
| grid-warm-initial | Ready frame (ms) | 15 | 1597.20 | 1642.10 | 1486.60 | 2084.30 |
| grid-warm-initial | Total transfer bytes | 15 | 2272.00 | 2272.00 | 2272.00 | 2272.00 |
| grid-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-initial | JS/CSS decoded bytes | 15 | 1226726.00 | 1226726.00 | 1226726.00 | 1226726.00 |
| grid-warm-initial | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | Long tasks | 15 | 4.00 | 6.00 | 4.00 | 6.00 |
| grid-warm-initial | Window blocking (ms) | 15 | 757.00 | 810.00 | 682.00 | 1199.00 |
| grid-warm-next | Ready frame (ms) | 15 | 296.20 | 315.50 | 261.80 | 357.20 |
| grid-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | DOM elements | 15 | 287.00 | 287.00 | 287.00 | 287.00 |
| grid-warm-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | Long tasks | 15 | 0.00 | 1.00 | 0.00 | 1.00 |
| grid-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 30.00 |
| grid-warm-previous | Ready frame (ms) | 15 | 47.00 | 51.80 | 25.70 | 52.90 |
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

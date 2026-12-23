# Orders grid benchmark

- gitSha: 42d30a6193d262cd796032d593f1f87c0f509f96
- date: 2026-12-23T11:48:43.972Z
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
- buildMs: 16796.8522
- brotliQuality: 11
- brotliPreparationMs: 9246.6692
- brotliOriginalBytes: 5115487
- brotliEncodedBytes: 681298
- serverPreparationMs: 239.92259999999806
- brotliBuildHits: 420
- brotliRuntimeFallbacks: 0

Scroll-last measures from a programmatic scroll to the end of the current page until the last record intersects the viewport and the next animation-frame callback.
All three variants use 50-record server pages and the same API. Each repetition uses a fresh browser context per mode, with a second document for the warm visit. Next and Previous are measured from pointerdown to the next animation-frame callback with the correct first record and total. Window blocking sums long-task portions beyond 50 ms intersecting the measurement window. It is not Lighthouse TBT.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| table-cold-initial | Ready frame (ms) | 15 | 1578.70 | 1589.30 | 1537.70 | 1615.00 |
| table-cold-initial | Total transfer bytes | 15 | 100756.00 | 100756.00 | 100756.00 | 100756.00 |
| table-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| table-cold-initial | JS/CSS transfer bytes | 15 | 97685.00 | 97685.00 | 97685.00 | 97685.00 |
| table-cold-initial | JS/CSS decoded bytes | 15 | 331873.00 | 331873.00 | 331873.00 | 331873.00 |
| table-cold-initial | DOM elements | 15 | 523.00 | 523.00 | 523.00 | 523.00 |
| table-cold-initial | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-initial | Long tasks | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| table-cold-initial | Window blocking (ms) | 15 | 166.00 | 173.00 | 138.00 | 177.00 |
| table-cold-next | Ready frame (ms) | 15 | 207.40 | 212.70 | 185.60 | 217.00 |
| table-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| table-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| table-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | DOM elements | 15 | 523.00 | 523.00 | 523.00 | 523.00 |
| table-cold-next | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Ready frame (ms) | 15 | 28.10 | 29.70 | 21.60 | 36.50 |
| table-cold-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | DOM elements | 15 | 523.00 | 523.00 | 523.00 | 523.00 |
| table-cold-previous | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-cold-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-cold-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | Ready frame (ms) | 15 | 886.80 | 953.70 | 728.30 | 1026.40 |
| table-warm-initial | Total transfer bytes | 15 | 2271.00 | 2271.00 | 2271.00 | 2271.00 |
| table-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-initial | JS/CSS decoded bytes | 15 | 331873.00 | 331873.00 | 331873.00 | 331873.00 |
| table-warm-initial | DOM elements | 15 | 523.00 | 523.00 | 523.00 | 523.00 |
| table-warm-initial | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-initial | Long tasks | 15 | 4.00 | 5.00 | 2.00 | 5.00 |
| table-warm-initial | Window blocking (ms) | 15 | 256.00 | 322.00 | 131.00 | 367.00 |
| table-warm-next | Ready frame (ms) | 15 | 220.30 | 227.80 | 185.70 | 237.40 |
| table-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| table-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | DOM elements | 15 | 523.00 | 523.00 | 523.00 | 523.00 |
| table-warm-next | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| table-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Ready frame (ms) | 15 | 41.20 | 50.70 | 21.30 | 53.30 |
| table-warm-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | DOM elements | 15 | 523.00 | 523.00 | 523.00 | 523.00 |
| table-warm-previous | Rendered rows | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| table-warm-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| table-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-initial | Ready frame (ms) | 15 | 1625.10 | 1647.80 | 1563.70 | 1656.30 |
| virtual-cold-initial | Total transfer bytes | 15 | 108619.00 | 108619.00 | 108619.00 | 108619.00 |
| virtual-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| virtual-cold-initial | JS/CSS transfer bytes | 15 | 105548.00 | 105548.00 | 105548.00 | 105548.00 |
| virtual-cold-initial | JS/CSS decoded bytes | 15 | 360294.00 | 360294.00 | 360294.00 | 360294.00 |
| virtual-cold-initial | DOM elements | 15 | 185.00 | 185.00 | 185.00 | 185.00 |
| virtual-cold-initial | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| virtual-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| virtual-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 2.00 | 4.00 |
| virtual-cold-initial | Window blocking (ms) | 15 | 166.00 | 170.00 | 135.00 | 177.00 |
| virtual-cold-next | Ready frame (ms) | 15 | 200.40 | 205.00 | 182.90 | 208.40 |
| virtual-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| virtual-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| virtual-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-next | DOM elements | 15 | 185.00 | 185.00 | 185.00 | 185.00 |
| virtual-cold-next | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| virtual-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| virtual-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | Ready frame (ms) | 15 | 18.00 | 19.70 | 13.10 | 20.20 |
| virtual-cold-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | DOM elements | 15 | 185.00 | 185.00 | 185.00 | 185.00 |
| virtual-cold-previous | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| virtual-cold-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | Ready frame (ms) | 15 | 17.70 | 21.80 | 11.60 | 24.60 |
| virtual-cold-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | DOM elements | 15 | 176.00 | 176.00 | 176.00 | 176.00 |
| virtual-cold-scrollLast | Rendered rows | 15 | 11.00 | 11.00 | 11.00 | 11.00 |
| virtual-cold-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-cold-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-initial | Ready frame (ms) | 15 | 943.40 | 1024.60 | 743.50 | 1098.30 |
| virtual-warm-initial | Total transfer bytes | 15 | 2271.00 | 2271.00 | 2271.00 | 2271.00 |
| virtual-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| virtual-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-initial | JS/CSS decoded bytes | 15 | 360294.00 | 360294.00 | 360294.00 | 360294.00 |
| virtual-warm-initial | DOM elements | 15 | 185.00 | 185.00 | 185.00 | 185.00 |
| virtual-warm-initial | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| virtual-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| virtual-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| virtual-warm-initial | Long tasks | 15 | 4.00 | 5.00 | 2.00 | 5.00 |
| virtual-warm-initial | Window blocking (ms) | 15 | 290.00 | 354.00 | 134.00 | 418.00 |
| virtual-warm-next | Ready frame (ms) | 15 | 213.40 | 224.50 | 184.30 | 233.60 |
| virtual-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| virtual-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| virtual-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-next | DOM elements | 15 | 185.00 | 185.00 | 185.00 | 185.00 |
| virtual-warm-next | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| virtual-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| virtual-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| virtual-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | Ready frame (ms) | 15 | 20.80 | 27.60 | 13.60 | 38.00 |
| virtual-warm-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | DOM elements | 15 | 185.00 | 185.00 | 185.00 | 185.00 |
| virtual-warm-previous | Rendered rows | 15 | 12.00 | 12.00 | 12.00 | 12.00 |
| virtual-warm-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | Ready frame (ms) | 15 | 19.40 | 21.80 | 11.70 | 25.40 |
| virtual-warm-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | DOM elements | 15 | 176.00 | 176.00 | 176.00 | 176.00 |
| virtual-warm-scrollLast | Rendered rows | 15 | 11.00 | 11.00 | 11.00 | 11.00 |
| virtual-warm-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| virtual-warm-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Ready frame (ms) | 15 | 2882.20 | 2891.50 | 2746.90 | 2908.00 |
| grid-cold-initial | Total transfer bytes | 15 | 303640.00 | 303640.00 | 303640.00 | 303640.00 |
| grid-cold-initial | API transfer bytes | 15 | 825.00 | 825.00 | 825.00 | 825.00 |
| grid-cold-initial | JS/CSS transfer bytes | 15 | 300569.00 | 300569.00 | 300569.00 | 300569.00 |
| grid-cold-initial | JS/CSS decoded bytes | 15 | 1227336.00 | 1227336.00 | 1227336.00 | 1227336.00 |
| grid-cold-initial | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-cold-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-initial | Long tasks | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| grid-cold-initial | Window blocking (ms) | 15 | 382.00 | 393.00 | 288.00 | 405.00 |
| grid-cold-next | Ready frame (ms) | 15 | 264.30 | 282.10 | 213.30 | 298.60 |
| grid-cold-next | Total transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | API transfer bytes | 15 | 820.00 | 820.00 | 820.00 | 820.00 |
| grid-cold-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-cold-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-cold-next | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-cold-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 2.00 |
| grid-cold-previous | Ready frame (ms) | 15 | 29.20 | 42.40 | 19.30 | 53.10 |
| grid-cold-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-cold-previous | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | Ready frame (ms) | 15 | 34.40 | 52.10 | 25.70 | 68.40 |
| grid-cold-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-cold-scrollLast | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-cold-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-cold-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-cold-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-warm-initial | Ready frame (ms) | 15 | 1433.10 | 1504.90 | 974.30 | 1579.40 |
| grid-warm-initial | Total transfer bytes | 15 | 2271.00 | 2271.00 | 2271.00 | 2271.00 |
| grid-warm-initial | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-initial | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-initial | JS/CSS decoded bytes | 15 | 1227336.00 | 1227336.00 | 1227336.00 | 1227336.00 |
| grid-warm-initial | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-warm-initial | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-initial | Long tasks | 15 | 4.00 | 4.00 | 3.00 | 5.00 |
| grid-warm-initial | Window blocking (ms) | 15 | 524.00 | 702.00 | 279.00 | 757.00 |
| grid-warm-next | Ready frame (ms) | 15 | 237.60 | 273.50 | 216.00 | 313.30 |
| grid-warm-next | Total transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| grid-warm-next | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-warm-next | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-next | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| grid-warm-next | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-next | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | Ready frame (ms) | 15 | 23.40 | 42.10 | 19.00 | 50.80 |
| grid-warm-previous | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-warm-previous | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-previous | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-previous | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | Ready frame (ms) | 15 | 40.80 | 54.80 | 25.10 | 64.40 |
| grid-warm-scrollLast | Total transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | JS/CSS transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | JS/CSS decoded bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | DOM elements | 15 | 291.00 | 291.00 | 291.00 | 291.00 |
| grid-warm-scrollLast | Rendered rows | 15 | 13.00 | 13.00 | 13.00 | 13.00 |
| grid-warm-scrollLast | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| grid-warm-scrollLast | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| grid-warm-scrollLast | Window blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 3.00 |

- 15/15 complete repetitions. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

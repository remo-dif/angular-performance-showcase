# Product pagination benchmark

- gitSha: 77543197309d4557c27ae9a5f87b59ff84a00293
- date: 2026-12-22T10:21:28.043Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- productPaginationBenchmark: true
- httpCompression: br
- dataSource: api
- apiBrotliQuality: 6
- buildMs: 13841.3714
- brotliQuality: 11
- brotliPreparationMs: 8746.4159
- brotliOriginalBytes: 4201281
- brotliEncodedBytes: 470873
- serverPreparationMs: 181.0056000000004
- brotliBuildHits: 415
- brotliRuntimeFallbacks: 0

Both modes start with the same preview. Cold jump navigates directly to the target index, continuing the old preview scroll after the full download. Warm jump returns to the start and revisits that index in the same document. Search phases apply or reapply the same filter. The ready frame checks the target product, position, total and visibility.
Product API bytes include page prefetches that complete during the phase, including those finishing after the target-ready frame. Loaded products counts the actual loaded records, excluding placeholders.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| browse-full-initial | Ready frame (ms) | 15 | 1511.00 | 1528.50 | 1458.10 | 1586.20 |
| browse-full-initial | API transfer bytes | 15 | 1139.00 | 1139.00 | 1139.00 | 1139.00 |
| browse-full-initial | API decoded body bytes | 15 | 11906.00 | 11906.00 | 11906.00 | 11906.00 |
| browse-full-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| browse-full-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-full-initial | Loaded products | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| browse-full-jumpCold | Ready frame (ms) | 15 | 560.60 | 566.80 | 548.30 | 571.60 |
| browse-full-jumpCold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| browse-full-jumpCold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| browse-full-jumpCold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| browse-full-jumpCold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-full-jumpCold | Loaded products | 15 | 5000.00 | 5000.00 | 5000.00 | 5000.00 |
| browse-full-jumpWarm | Ready frame (ms) | 15 | 16.90 | 18.60 | 12.00 | 22.10 |
| browse-full-jumpWarm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-full-jumpWarm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-full-jumpWarm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-full-jumpWarm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-full-jumpWarm | Loaded products | 15 | 5000.00 | 5000.00 | 5000.00 | 5000.00 |
| browse-paged-initial | Ready frame (ms) | 15 | 1500.80 | 1513.40 | 1460.20 | 1581.50 |
| browse-paged-initial | API transfer bytes | 15 | 1139.00 | 1139.00 | 1139.00 | 1139.00 |
| browse-paged-initial | API decoded body bytes | 15 | 11906.00 | 11906.00 | 11906.00 | 11906.00 |
| browse-paged-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| browse-paged-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-paged-initial | Loaded products | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| browse-paged-jumpCold | Ready frame (ms) | 15 | 207.50 | 218.40 | 202.00 | 229.80 |
| browse-paged-jumpCold | API transfer bytes | 15 | 1096.00 | 1096.00 | 1096.00 | 1096.00 |
| browse-paged-jumpCold | API decoded body bytes | 15 | 12195.00 | 12195.00 | 12195.00 | 12195.00 |
| browse-paged-jumpCold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| browse-paged-jumpCold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-paged-jumpCold | Loaded products | 15 | 100.00 | 100.00 | 100.00 | 100.00 |
| browse-paged-jumpWarm | Ready frame (ms) | 15 | 18.70 | 20.10 | 12.60 | 29.80 |
| browse-paged-jumpWarm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-paged-jumpWarm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-paged-jumpWarm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-paged-jumpWarm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| browse-paged-jumpWarm | Loaded products | 15 | 100.00 | 100.00 | 100.00 | 100.00 |
| search-full-initial | Ready frame (ms) | 15 | 1484.50 | 1499.60 | 1455.00 | 1540.50 |
| search-full-initial | API transfer bytes | 15 | 1139.00 | 1139.00 | 1139.00 | 1139.00 |
| search-full-initial | API decoded body bytes | 15 | 11906.00 | 11906.00 | 11906.00 | 11906.00 |
| search-full-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-full-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-initial | Loaded products | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| search-full-filterCold | Ready frame (ms) | 15 | 471.20 | 483.20 | 458.90 | 497.00 |
| search-full-filterCold | API transfer bytes | 15 | 22434.00 | 22434.00 | 22434.00 | 22434.00 |
| search-full-filterCold | API decoded body bytes | 15 | 511934.00 | 511934.00 | 511934.00 | 511934.00 |
| search-full-filterCold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-full-filterCold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-filterCold | Loaded products | 15 | 2084.00 | 2084.00 | 2084.00 | 2084.00 |
| search-full-jumpCold | Ready frame (ms) | 15 | 22.70 | 23.70 | 19.40 | 27.30 |
| search-full-jumpCold | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpCold | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpCold | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpCold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpCold | Loaded products | 15 | 2084.00 | 2084.00 | 2084.00 | 2084.00 |
| search-full-jumpWarm | Ready frame (ms) | 15 | 14.20 | 16.90 | 11.30 | 21.70 |
| search-full-jumpWarm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpWarm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpWarm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpWarm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-full-jumpWarm | Loaded products | 15 | 2084.00 | 2084.00 | 2084.00 | 2084.00 |
| search-full-filterWarm | Ready frame (ms) | 15 | 358.30 | 364.30 | 345.20 | 375.30 |
| search-full-filterWarm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| search-full-filterWarm | API decoded body bytes | 15 | 511934.00 | 511934.00 | 511934.00 | 511934.00 |
| search-full-filterWarm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-full-filterWarm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-full-filterWarm | Loaded products | 15 | 2084.00 | 2084.00 | 2084.00 | 2084.00 |
| search-paged-initial | Ready frame (ms) | 15 | 1475.70 | 1517.50 | 1434.20 | 1541.90 |
| search-paged-initial | API transfer bytes | 15 | 1139.00 | 1139.00 | 1139.00 | 1139.00 |
| search-paged-initial | API decoded body bytes | 15 | 11906.00 | 11906.00 | 11906.00 | 11906.00 |
| search-paged-initial | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-paged-initial | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-paged-initial | Loaded products | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| search-paged-filterCold | Ready frame (ms) | 15 | 351.50 | 358.50 | 342.10 | 365.70 |
| search-paged-filterCold | API transfer bytes | 15 | 1134.00 | 1134.00 | 1134.00 | 1134.00 |
| search-paged-filterCold | API decoded body bytes | 15 | 12156.00 | 12156.00 | 12156.00 | 12156.00 |
| search-paged-filterCold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-paged-filterCold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-paged-filterCold | Loaded products | 15 | 50.00 | 50.00 | 50.00 | 50.00 |
| search-paged-jumpCold | Ready frame (ms) | 15 | 201.20 | 212.80 | 190.30 | 217.50 |
| search-paged-jumpCold | API transfer bytes | 15 | 1152.00 | 1152.00 | 1152.00 | 1152.00 |
| search-paged-jumpCold | API decoded body bytes | 15 | 12214.00 | 12214.00 | 12214.00 | 12214.00 |
| search-paged-jumpCold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-paged-jumpCold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-paged-jumpCold | Loaded products | 15 | 100.00 | 100.00 | 100.00 | 100.00 |
| search-paged-jumpWarm | Ready frame (ms) | 15 | 15.90 | 18.40 | 13.80 | 20.30 |
| search-paged-jumpWarm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-paged-jumpWarm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-paged-jumpWarm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-paged-jumpWarm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| search-paged-jumpWarm | Loaded products | 15 | 100.00 | 100.00 | 100.00 | 100.00 |
| search-paged-filterWarm | Ready frame (ms) | 15 | 339.70 | 346.50 | 331.70 | 350.30 |
| search-paged-filterWarm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| search-paged-filterWarm | API decoded body bytes | 15 | 12156.00 | 12156.00 | 12156.00 | 12156.00 |
| search-paged-filterWarm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-paged-filterWarm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| search-paged-filterWarm | Loaded products | 15 | 50.00 | 50.00 | 50.00 | 50.00 |

## Coverage

- browse: 15/15 complete pairs. Target: Product 3071. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- search: 15/15 complete pairs. Target: Product 2180. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

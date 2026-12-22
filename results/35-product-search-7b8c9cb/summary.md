# Product search benchmark

- gitSha: 7b8c9cb4dae52a3a71d7d86ae942f150e82d4f82
- date: 2026-12-22T09:04:44.579Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- productSearchBenchmark: true
- httpCompression: br
- dataSource: api
- apiBrotliQuality: 6
- buildMs: 12371.314
- brotliQuality: 11
- brotliPreparationMs: 7630.161700000001
- brotliOriginalBytes: 4193537
- brotliEncodedBytes: 469148
- serverPreparationMs: 171.39429999999993
- brotliBuildHits: 415
- brotliRuntimeFallbacks: 0

Cold search starts from the preview in a fresh browser context. Warm search repeats the same filter after clearing it in the same document. The interval runs from the first input/change event to the next animation-frame callback with the correct result count, first row and applied filters.
API transfer bytes cover Resource Timing entries completed in the action window. CDP received body bytes also record reported data for canceled requests. Client warm results reuse the in-memory catalog; server warm results use ordinary HTTP caching and revalidation.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| broad-search-client-cold | Ready frame (ms) | 15 | 485.60 | 488.90 | 463.30 | 493.90 |
| broad-search-client-cold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| broad-search-client-cold | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| broad-search-client-cold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| broad-search-client-cold | CDP received body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| broad-search-client-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| broad-search-client-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | Ready frame (ms) | 15 | 18.20 | 20.10 | 15.30 | 21.50 |
| broad-search-client-warm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | API encoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-client-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-cold | Ready frame (ms) | 15 | 333.20 | 334.80 | 309.50 | 343.80 |
| broad-search-server-cold | API transfer bytes | 15 | 22434.00 | 22434.00 | 22434.00 | 22434.00 |
| broad-search-server-cold | API encoded body bytes | 15 | 22134.00 | 22134.00 | 22134.00 | 22134.00 |
| broad-search-server-cold | API decoded body bytes | 15 | 511934.00 | 511934.00 | 511934.00 | 511934.00 |
| broad-search-server-cold | CDP received body bytes | 15 | 22134.00 | 22134.00 | 22134.00 | 22134.00 |
| broad-search-server-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| broad-search-server-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-warm | Ready frame (ms) | 15 | 214.40 | 217.60 | 195.00 | 224.10 |
| broad-search-server-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| broad-search-server-warm | API encoded body bytes | 15 | 22134.00 | 22134.00 | 22134.00 | 22134.00 |
| broad-search-server-warm | API decoded body bytes | 15 | 511934.00 | 511934.00 | 511934.00 | 511934.00 |
| broad-search-server-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| broad-search-server-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| broad-search-server-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| broad-search-server-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-cold | Ready frame (ms) | 15 | 483.70 | 493.10 | 466.00 | 500.50 |
| category-client-cold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| category-client-cold | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| category-client-cold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| category-client-cold | CDP received body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| category-client-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-client-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | Ready frame (ms) | 15 | 16.90 | 18.30 | 16.10 | 21.80 |
| category-client-warm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | API encoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-client-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-cold | Ready frame (ms) | 15 | 263.50 | 269.70 | 250.20 | 274.20 |
| category-server-cold | API transfer bytes | 15 | 10459.00 | 10459.00 | 10459.00 | 10459.00 |
| category-server-cold | API encoded body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-server-cold | API decoded body bytes | 15 | 233171.00 | 233171.00 | 233171.00 | 233171.00 |
| category-server-cold | CDP received body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-server-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-server-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-warm | Ready frame (ms) | 15 | 210.40 | 214.90 | 198.20 | 224.60 |
| category-server-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| category-server-warm | API encoded body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-server-warm | API decoded body bytes | 15 | 233171.00 | 233171.00 | 233171.00 | 233171.00 |
| category-server-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-server-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-server-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-server-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-cold | Ready frame (ms) | 15 | 472.90 | 475.80 | 457.60 | 480.30 |
| narrow-search-client-cold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| narrow-search-client-cold | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| narrow-search-client-cold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| narrow-search-client-cold | CDP received body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| narrow-search-client-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-client-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | Ready frame (ms) | 15 | 16.00 | 18.60 | 13.20 | 21.30 |
| narrow-search-client-warm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | API encoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-client-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-cold | Ready frame (ms) | 15 | 207.60 | 213.60 | 195.80 | 226.10 |
| narrow-search-server-cold | API transfer bytes | 15 | 540.00 | 540.00 | 540.00 | 540.00 |
| narrow-search-server-cold | API encoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-server-cold | API decoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-server-cold | CDP received body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-server-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-server-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-warm | Ready frame (ms) | 15 | 197.20 | 199.20 | 185.40 | 208.00 |
| narrow-search-server-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| narrow-search-server-warm | API encoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-server-warm | API decoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-server-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-server-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-server-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-server-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-cold | Ready frame (ms) | 15 | 470.50 | 478.50 | 459.50 | 486.30 |
| three-keys-client-cold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| three-keys-client-cold | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-client-cold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| three-keys-client-cold | CDP received body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-client-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-client-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | Ready frame (ms) | 15 | 138.60 | 140.50 | 131.00 | 145.20 |
| three-keys-client-warm | API transfer bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | API encoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | API decoded body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | API requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-client-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-server-cold | Ready frame (ms) | 15 | 601.30 | 612.70 | 579.00 | 628.80 |
| three-keys-server-cold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| three-keys-server-cold | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-server-cold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| three-keys-server-cold | CDP received body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-server-cold | API requests | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-server-cold | Canceled requests | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| three-keys-server-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-server-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-server-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-server-warm | Ready frame (ms) | 15 | 369.90 | 375.00 | 341.20 | 378.50 |
| three-keys-server-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| three-keys-server-warm | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-server-warm | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| three-keys-server-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-server-warm | API requests | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-server-warm | Canceled requests | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| three-keys-server-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-server-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-server-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |

## Coverage

- broad-search: 15/15 complete pairs. Expected 2084 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- category: 15/15 complete pairs. Expected 1000 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- narrow-search: 15/15 complete pairs. Expected 1 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- three-keys: 15/15 complete pairs. Expected 5000 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

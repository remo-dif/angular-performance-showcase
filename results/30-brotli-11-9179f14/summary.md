# HTTP cache measurement summary

- gitSha: 9179f14e0640c898bd032da1022f1b164741be2e
- date: 2026-12-21T21:02:01.972Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- cacheBenchmark: true
- httpCompression: br
- buildMs: 12608.6713
- brotliQuality: 11
- brotliPreparationMs: 7729.262499999999
- brotliOriginalBytes: 4192190
- brotliEncodedBytes: 468091
- serverPreparationMs: 144.3181999999997
- brotliBuildHits: 414
- brotliRuntimeFallbacks: 0

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 1555.10 | 1561.00 | 1539.40 | 1573.60 |
| analytics-cold | Transfer bytes | 7 | 113299.00 | 113299.00 | 113299.00 | 113299.00 |
| analytics-cold | Encoded body bytes | 7 | 110599.00 | 110599.00 | 110599.00 | 110599.00 |
| analytics-cold | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-cold | Fixture transfer bytes | 7 | 18067.00 | 18067.00 | 18067.00 | 18067.00 |
| analytics-cold | JS/CSS transfer bytes | 7 | 93578.00 | 93578.00 | 93578.00 | 93578.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 717.70 | 720.20 | 700.90 | 726.50 |
| analytics-warm | Transfer bytes | 7 | 2254.00 | 2254.00 | 2254.00 | 2254.00 |
| analytics-warm | Encoded body bytes | 7 | 110599.00 | 110599.00 | 110599.00 | 110599.00 |
| analytics-warm | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 1178.70 | 1194.40 | 1169.50 | 1200.80 |
| dashboard-cold | Transfer bytes | 7 | 95518.00 | 95518.00 | 95518.00 | 95518.00 |
| dashboard-cold | Encoded body bytes | 7 | 93418.00 | 93418.00 | 93418.00 | 93418.00 |
| dashboard-cold | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 93289.00 | 93289.00 | 93289.00 | 93289.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 570.80 | 608.00 | 559.70 | 628.80 |
| dashboard-warm | Transfer bytes | 7 | 1954.00 | 1954.00 | 1954.00 | 1954.00 |
| dashboard-warm | Encoded body bytes | 7 | 93418.00 | 93418.00 | 93418.00 | 93418.00 |
| dashboard-warm | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 1515.90 | 1526.20 | 1503.10 | 1540.10 |
| orders-cold | Transfer bytes | 7 | 97150.00 | 97150.00 | 97150.00 | 97150.00 |
| orders-cold | Encoded body bytes | 7 | 94450.00 | 94450.00 | 94450.00 | 94450.00 |
| orders-cold | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-cold | Fixture transfer bytes | 7 | 1323.00 | 1323.00 | 1323.00 | 1323.00 |
| orders-cold | JS/CSS transfer bytes | 7 | 94173.00 | 94173.00 | 94173.00 | 94173.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 742.70 | 756.90 | 727.30 | 763.40 |
| orders-warm | Transfer bytes | 7 | 2254.00 | 2254.00 | 2254.00 | 2254.00 |
| orders-warm | Encoded body bytes | 7 | 94450.00 | 94450.00 | 94450.00 | 94450.00 |
| orders-warm | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 1588.80 | 1614.10 | 1577.00 | 1621.80 |
| products-cold | Transfer bytes | 7 | 113866.00 | 113866.00 | 111454.00 | 116256.00 |
| products-cold | Encoded body bytes | 7 | 110566.00 | 110566.00 | 108454.00 | 112656.00 |
| products-cold | Decoded body bytes | 7 | 391636.00 | 391636.00 | 389524.00 | 393726.00 |
| products-cold | Fixture transfer bytes | 7 | 8734.00 | 8734.00 | 6322.00 | 11124.00 |
| products-cold | JS/CSS transfer bytes | 7 | 103478.00 | 103478.00 | 103478.00 | 103478.00 |
| products-cold | Resources | 7 | 11.00 | 11.00 | 10.00 | 12.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 389.70 | 391.40 | 387.30 | 394.00 |
| products-full-catalog-cold | Transfer bytes | 7 | 37547.00 | 37547.00 | 37547.00 | 37547.00 |
| products-full-catalog-cold | Encoded body bytes | 7 | 37247.00 | 37247.00 | 37247.00 | 37247.00 |
| products-full-catalog-cold | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 37547.00 | 37547.00 | 37547.00 | 37547.00 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 989.20 | 999.60 | 945.90 | 1073.60 |
| products-warm | Transfer bytes | 7 | 2854.00 | 3154.00 | 2854.00 | 3454.00 |
| products-warm | Encoded body bytes | 7 | 108454.00 | 110566.00 | 108454.00 | 112656.00 |
| products-warm | Decoded body bytes | 7 | 389524.00 | 391636.00 | 389524.00 | 393726.00 |
| products-warm | Fixture transfer bytes | 7 | 1200.00 | 1500.00 | 1200.00 | 1800.00 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 10.00 | 11.00 | 10.00 | 12.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 4.00 | 5.00 | 4.00 | 6.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 232.90 | 236.00 | 223.40 | 236.70 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Encoded body bytes | 7 | 37247.00 | 37247.00 | 37247.00 | 37247.00 |
| products-full-catalog-warm | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-warm | Fixture transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-warm | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |

## Coverage

- analytics: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- dashboard: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- orders: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- products: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

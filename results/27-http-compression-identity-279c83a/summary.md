# HTTP cache measurement summary

- gitSha: 279c83aff5c259174270756ef636c0f3b0639f78
- date: 2026-12-21T20:46:58.730Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- cacheBenchmark: true
- httpCompression: identity
- serverPreparationMs: 402.08110000000033

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 2843.40 | 2856.70 | 2824.30 | 2866.90 |
| analytics-cold | Transfer bytes | 7 | 377974.00 | 377974.00 | 377974.00 | 377974.00 |
| analytics-cold | Encoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-cold | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-cold | Fixture transfer bytes | 7 | 45987.00 | 45987.00 | 45987.00 | 45987.00 |
| analytics-cold | JS/CSS transfer bytes | 7 | 327888.00 | 327888.00 | 327888.00 | 327888.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 841.20 | 867.90 | 788.00 | 871.60 |
| analytics-warm | Transfer bytes | 7 | 4699.00 | 4699.00 | 4699.00 | 4699.00 |
| analytics-warm | Encoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-warm | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 2321.40 | 2364.10 | 2314.00 | 2369.70 |
| dashboard-cold | Transfer bytes | 7 | 332671.00 | 332671.00 | 332671.00 | 332671.00 |
| dashboard-cold | Encoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-cold | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 327997.00 | 327997.00 | 327997.00 | 327997.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 586.30 | 592.90 | 565.80 | 596.60 |
| dashboard-warm | Transfer bytes | 7 | 4399.00 | 4399.00 | 4399.00 | 4399.00 |
| dashboard-warm | Encoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-warm | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 2671.90 | 2678.10 | 2665.30 | 2680.80 |
| orders-cold | Transfer bytes | 7 | 338046.00 | 338046.00 | 338046.00 | 338046.00 |
| orders-cold | Encoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-cold | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-cold | Fixture transfer bytes | 7 | 3912.00 | 3912.00 | 3912.00 | 3912.00 |
| orders-cold | JS/CSS transfer bytes | 7 | 330035.00 | 330035.00 | 330035.00 | 330035.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 878.10 | 907.70 | 805.90 | 925.10 |
| orders-warm | Transfer bytes | 7 | 4699.00 | 4699.00 | 4699.00 | 4699.00 |
| orders-warm | Encoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-warm | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 2955.80 | 2967.20 | 2943.50 | 2968.30 |
| products-cold | Transfer bytes | 7 | 394936.00 | 394936.00 | 392524.00 | 394936.00 |
| products-cold | Encoded body bytes | 7 | 391636.00 | 391636.00 | 389524.00 | 391636.00 |
| products-cold | Decoded body bytes | 7 | 391636.00 | 391636.00 | 389524.00 | 391636.00 |
| products-cold | Fixture transfer bytes | 7 | 19911.00 | 19911.00 | 17499.00 | 19911.00 |
| products-cold | JS/CSS transfer bytes | 7 | 370926.00 | 370926.00 | 370926.00 | 370926.00 |
| products-cold | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 6153.00 | 6168.10 | 6147.50 | 6176.20 |
| products-full-catalog-cold | Transfer bytes | 7 | 1211056.00 | 1211056.00 | 1211056.00 | 1211056.00 |
| products-full-catalog-cold | Encoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 1211056.00 | 1211056.00 | 1211056.00 | 1211056.00 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 1025.60 | 1064.20 | 1003.30 | 1066.80 |
| products-warm | Transfer bytes | 7 | 5599.00 | 5599.00 | 5299.00 | 5599.00 |
| products-warm | Encoded body bytes | 7 | 391636.00 | 391636.00 | 389524.00 | 391636.00 |
| products-warm | Decoded body bytes | 7 | 391636.00 | 391636.00 | 389524.00 | 391636.00 |
| products-warm | Fixture transfer bytes | 7 | 1500.00 | 1500.00 | 1200.00 | 1500.00 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 5.00 | 5.00 | 4.00 | 5.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 231.20 | 233.40 | 219.60 | 235.60 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Encoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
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

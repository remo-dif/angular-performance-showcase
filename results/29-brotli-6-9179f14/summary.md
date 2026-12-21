# HTTP cache measurement summary

- gitSha: 9179f14e0640c898bd032da1022f1b164741be2e
- date: 2026-12-21T21:00:25.386Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- cacheBenchmark: true
- httpCompression: br
- buildMs: 6264.3655
- brotliQuality: 6
- brotliPreparationMs: 1603.1901999999995
- brotliOriginalBytes: 4192190
- brotliEncodedBytes: 556782
- serverPreparationMs: 108.99330000000009
- brotliBuildHits: 414
- brotliRuntimeFallbacks: 0

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 1638.00 | 1640.90 | 1592.70 | 1709.40 |
| analytics-cold | Transfer bytes | 7 | 123657.00 | 123657.00 | 123657.00 | 123657.00 |
| analytics-cold | Encoded body bytes | 7 | 120957.00 | 120957.00 | 120957.00 | 120957.00 |
| analytics-cold | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-cold | Fixture transfer bytes | 7 | 20240.00 | 20240.00 | 20240.00 | 20240.00 |
| analytics-cold | JS/CSS transfer bytes | 7 | 101600.00 | 101600.00 | 101600.00 | 101600.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 746.30 | 772.30 | 713.50 | 803.60 |
| analytics-warm | Transfer bytes | 7 | 2417.00 | 2417.00 | 2417.00 | 2417.00 |
| analytics-warm | Encoded body bytes | 7 | 120957.00 | 120957.00 | 120957.00 | 120957.00 |
| analytics-warm | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 1216.20 | 1221.60 | 1205.30 | 1256.00 |
| dashboard-cold | Transfer bytes | 7 | 103717.00 | 103717.00 | 103717.00 | 103717.00 |
| dashboard-cold | Encoded body bytes | 7 | 101617.00 | 101617.00 | 101617.00 | 101617.00 |
| dashboard-cold | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 101325.00 | 101325.00 | 101325.00 | 101325.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 591.20 | 597.20 | 567.70 | 597.40 |
| dashboard-warm | Transfer bytes | 7 | 2117.00 | 2117.00 | 2117.00 | 2117.00 |
| dashboard-warm | Encoded body bytes | 7 | 101617.00 | 101617.00 | 101617.00 | 101617.00 |
| dashboard-warm | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 1580.60 | 1605.90 | 1544.20 | 1720.70 |
| orders-cold | Transfer bytes | 7 | 105448.00 | 105448.00 | 105448.00 | 105448.00 |
| orders-cold | Encoded body bytes | 7 | 102748.00 | 102748.00 | 102748.00 | 102748.00 |
| orders-cold | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-cold | Fixture transfer bytes | 7 | 1400.00 | 1400.00 | 1400.00 | 1400.00 |
| orders-cold | JS/CSS transfer bytes | 7 | 102231.00 | 102231.00 | 102231.00 | 102231.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 758.30 | 760.40 | 738.40 | 765.00 |
| orders-warm | Transfer bytes | 7 | 2417.00 | 2417.00 | 2417.00 | 2417.00 |
| orders-warm | Encoded body bytes | 7 | 102748.00 | 102748.00 | 102748.00 | 102748.00 |
| orders-warm | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 1637.10 | 1649.20 | 1625.80 | 1729.40 |
| products-cold | Transfer bytes | 7 | 123164.00 | 123164.00 | 120752.00 | 123164.00 |
| products-cold | Encoded body bytes | 7 | 119864.00 | 119864.00 | 117752.00 | 119864.00 |
| products-cold | Decoded body bytes | 7 | 391636.00 | 391636.00 | 389524.00 | 391636.00 |
| products-cold | Fixture transfer bytes | 7 | 8844.00 | 8844.00 | 6432.00 | 8844.00 |
| products-cold | JS/CSS transfer bytes | 7 | 112503.00 | 112503.00 | 112503.00 | 112503.00 |
| products-cold | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 450.40 | 454.10 | 446.90 | 458.70 |
| products-full-catalog-cold | Transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| products-full-catalog-cold | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 1018.60 | 1036.10 | 912.30 | 1081.80 |
| products-warm | Transfer bytes | 7 | 3017.00 | 3317.00 | 3017.00 | 3317.00 |
| products-warm | Encoded body bytes | 7 | 117752.00 | 119864.00 | 117752.00 | 119864.00 |
| products-warm | Decoded body bytes | 7 | 389524.00 | 391636.00 | 389524.00 | 391636.00 |
| products-warm | Fixture transfer bytes | 7 | 1200.00 | 1500.00 | 1200.00 | 1500.00 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 10.00 | 11.00 | 10.00 | 11.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 4.00 | 5.00 | 4.00 | 5.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 235.10 | 239.40 | 222.50 | 246.00 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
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

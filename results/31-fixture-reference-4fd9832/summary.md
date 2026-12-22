# HTTP cache measurement summary

- gitSha: 4fd98324bf72ee6a69e3aa3e603d78ac6af32472
- date: 2026-12-22T08:35:32.192Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- cacheBenchmark: true
- httpCompression: br
- dataSource: fixtures
- buildMs: 10491.989800000001
- brotliQuality: 6
- brotliPreparationMs: 2528.7003999999997
- brotliOriginalBytes: 4192162
- brotliEncodedBytes: 556776
- serverPreparationMs: 136.94060000000172
- brotliBuildHits: 414
- brotliRuntimeFallbacks: 0

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 1625.00 | 1644.30 | 1599.90 | 1652.60 |
| analytics-cold | Transfer bytes | 7 | 123648.00 | 123648.00 | 123648.00 | 123648.00 |
| analytics-cold | Encoded body bytes | 7 | 120948.00 | 120948.00 | 120948.00 | 120948.00 |
| analytics-cold | Decoded body bytes | 7 | 375252.00 | 375252.00 | 375252.00 | 375252.00 |
| analytics-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | API transfer bytes | 7 | 20240.00 | 20240.00 | 20240.00 | 20240.00 |
| analytics-cold | Primary API TTFB (ms) | 7 | 0.70 | 0.80 | 0.50 | 0.90 |
| analytics-cold | Primary API response (ms) | 7 | 255.90 | 257.80 | 246.90 | 259.70 |
| analytics-cold | Primary server work (ms) | 7 | 0.20 | 0.20 | 0.11 | 0.22 |
| analytics-cold | JS/CSS transfer bytes | 7 | 101594.00 | 101594.00 | 101594.00 | 101594.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 725.70 | 744.70 | 700.80 | 776.10 |
| analytics-warm | Transfer bytes | 7 | 2414.00 | 2414.00 | 2414.00 | 2414.00 |
| analytics-warm | Encoded body bytes | 7 | 120948.00 | 120948.00 | 120948.00 | 120948.00 |
| analytics-warm | Decoded body bytes | 7 | 375252.00 | 375252.00 | 375252.00 | 375252.00 |
| analytics-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | Primary API TTFB (ms) | 7 | 0.70 | 0.80 | 0.40 | 1.00 |
| analytics-warm | Primary API response (ms) | 7 | 160.30 | 164.70 | 158.80 | 167.40 |
| analytics-warm | Primary server work (ms) | 7 | 0.18 | 0.22 | 0.11 | 0.35 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 1217.30 | 1225.10 | 1206.80 | 1375.30 |
| dashboard-cold | Transfer bytes | 7 | 103713.00 | 103713.00 | 103713.00 | 103713.00 |
| dashboard-cold | Encoded body bytes | 7 | 101613.00 | 101613.00 | 101613.00 | 101613.00 |
| dashboard-cold | Decoded body bytes | 7 | 330557.00 | 330557.00 | 330557.00 | 330557.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | API transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | Primary API TTFB (ms) | 7 | 2.40 | 2.70 | 0.80 | 3.00 |
| dashboard-cold | Primary API response (ms) | 7 | 158.50 | 160.70 | 155.60 | 163.30 |
| dashboard-cold | Primary server work (ms) | 7 | 0.15 | 0.20 | 0.11 | 0.25 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 101324.00 | 101324.00 | 101324.00 | 101324.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 577.00 | 599.60 | 555.50 | 634.90 |
| dashboard-warm | Transfer bytes | 7 | 2114.00 | 2114.00 | 2114.00 | 2114.00 |
| dashboard-warm | Encoded body bytes | 7 | 101613.00 | 101613.00 | 101613.00 | 101613.00 |
| dashboard-warm | Decoded body bytes | 7 | 330557.00 | 330557.00 | 330557.00 | 330557.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | API transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | Primary API TTFB (ms) | 7 | 0.60 | 0.70 | 0.50 | 0.90 |
| dashboard-warm | Primary API response (ms) | 7 | 167.70 | 169.50 | 156.80 | 178.60 |
| dashboard-warm | Primary server work (ms) | 7 | 0.13 | 0.19 | 0.11 | 0.28 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 1574.30 | 1605.00 | 1548.20 | 1706.10 |
| orders-cold | Transfer bytes | 7 | 105438.00 | 105438.00 | 105438.00 | 105438.00 |
| orders-cold | Encoded body bytes | 7 | 102738.00 | 102738.00 | 102738.00 | 102738.00 |
| orders-cold | Decoded body bytes | 7 | 335324.00 | 335324.00 | 335324.00 | 335324.00 |
| orders-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | API transfer bytes | 7 | 1400.00 | 1400.00 | 1400.00 | 1400.00 |
| orders-cold | Primary API TTFB (ms) | 7 | 0.60 | 0.80 | 0.60 | 1.00 |
| orders-cold | Primary API response (ms) | 7 | 158.30 | 159.50 | 156.60 | 163.40 |
| orders-cold | Primary server work (ms) | 7 | 0.18 | 0.22 | 0.10 | 0.37 |
| orders-cold | JS/CSS transfer bytes | 7 | 102224.00 | 102224.00 | 102224.00 | 102224.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 758.60 | 773.60 | 719.40 | 837.40 |
| orders-warm | Transfer bytes | 7 | 2414.00 | 2414.00 | 2414.00 | 2414.00 |
| orders-warm | Encoded body bytes | 7 | 102738.00 | 102738.00 | 102738.00 | 102738.00 |
| orders-warm | Decoded body bytes | 7 | 335324.00 | 335324.00 | 335324.00 | 335324.00 |
| orders-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | Primary API TTFB (ms) | 7 | 0.60 | 0.70 | 0.40 | 0.80 |
| orders-warm | Primary API response (ms) | 7 | 159.80 | 163.80 | 157.30 | 172.10 |
| orders-warm | Primary server work (ms) | 7 | 0.13 | 0.21 | 0.11 | 0.24 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 1656.80 | 1679.40 | 1626.50 | 1740.00 |
| products-cold | Transfer bytes | 7 | 120748.00 | 123160.00 | 120748.00 | 125550.00 |
| products-cold | Encoded body bytes | 7 | 117748.00 | 119860.00 | 117748.00 | 121950.00 |
| products-cold | Decoded body bytes | 7 | 389503.00 | 391615.00 | 389503.00 | 393705.00 |
| products-cold | Fixture transfer bytes | 7 | 4718.00 | 7130.00 | 4718.00 | 9520.00 |
| products-cold | API transfer bytes | 7 | 1714.00 | 1714.00 | 1714.00 | 1714.00 |
| products-cold | Primary API TTFB (ms) | 7 | 0.60 | 0.60 | 0.40 | 0.70 |
| products-cold | Primary API response (ms) | 7 | 160.80 | 162.80 | 157.60 | 167.30 |
| products-cold | Primary server work (ms) | 7 | 0.14 | 0.15 | 0.11 | 0.20 |
| products-cold | JS/CSS transfer bytes | 7 | 112502.00 | 112502.00 | 112502.00 | 112502.00 |
| products-cold | Resources | 7 | 10.00 | 11.00 | 10.00 | 12.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 451.40 | 455.20 | 446.80 | 461.60 |
| products-full-catalog-cold | Transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| products-full-catalog-cold | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | API transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | Primary API TTFB (ms) | 7 | 0.50 | 0.70 | 0.50 | 0.70 |
| products-full-catalog-cold | Primary API response (ms) | 7 | 405.20 | 406.50 | 401.00 | 407.20 |
| products-full-catalog-cold | Primary server work (ms) | 7 | 0.14 | 0.16 | 0.11 | 0.18 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 971.60 | 1034.40 | 901.90 | 1106.20 |
| products-warm | Transfer bytes | 7 | 3314.00 | 3314.00 | 3014.00 | 3314.00 |
| products-warm | Encoded body bytes | 7 | 119860.00 | 119860.00 | 117748.00 | 119860.00 |
| products-warm | Decoded body bytes | 7 | 391615.00 | 391615.00 | 389503.00 | 391615.00 |
| products-warm | Fixture transfer bytes | 7 | 900.00 | 900.00 | 600.00 | 900.00 |
| products-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| products-warm | Primary API TTFB (ms) | 7 | 0.60 | 0.60 | 0.50 | 0.70 |
| products-warm | Primary API response (ms) | 7 | 159.00 | 161.60 | 156.40 | 167.80 |
| products-warm | Primary server work (ms) | 7 | 0.14 | 0.18 | 0.11 | 0.22 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 5.00 | 5.00 | 4.00 | 5.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 229.80 | 236.80 | 218.60 | 250.20 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| products-full-catalog-warm | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | API transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Primary API TTFB (ms) | 7 | 0.60 | 0.60 | 0.50 | 0.70 |
| products-full-catalog-warm | Primary API response (ms) | 7 | 162.00 | 164.40 | 159.60 | 172.50 |
| products-full-catalog-warm | Primary server work (ms) | 7 | 0.12 | 0.15 | 0.11 | 0.19 |
| products-full-catalog-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-warm | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |

## Coverage

- analytics: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- dashboard: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- orders: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- products: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

# HTTP cache measurement summary

- gitSha: 4fd98324bf72ee6a69e3aa3e603d78ac6af32472
- date: 2026-12-22T08:37:11.169Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- cacheBenchmark: true
- httpCompression: br
- dataSource: api
- apiBrotliQuality: 6
- buildMs: 6526.0183
- brotliQuality: 6
- brotliPreparationMs: 1769.7427000000002
- brotliOriginalBytes: 4192162
- brotliEncodedBytes: 556776
- serverPreparationMs: 126.84180000000015
- brotliBuildHits: 414
- brotliRuntimeFallbacks: 0

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 1608.40 | 1626.70 | 1593.70 | 1644.10 |
| analytics-cold | Transfer bytes | 7 | 123648.00 | 123648.00 | 123648.00 | 123648.00 |
| analytics-cold | Encoded body bytes | 7 | 120948.00 | 120948.00 | 120948.00 | 120948.00 |
| analytics-cold | Decoded body bytes | 7 | 375252.00 | 375252.00 | 375252.00 | 375252.00 |
| analytics-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | API transfer bytes | 7 | 20240.00 | 20240.00 | 20240.00 | 20240.00 |
| analytics-cold | Primary API TTFB (ms) | 7 | 7.00 | 8.10 | 5.60 | 8.60 |
| analytics-cold | Primary API response (ms) | 7 | 256.30 | 258.60 | 250.40 | 269.40 |
| analytics-cold | Primary server work (ms) | 7 | 6.52 | 7.55 | 5.02 | 8.00 |
| analytics-cold | JS/CSS transfer bytes | 7 | 101594.00 | 101594.00 | 101594.00 | 101594.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 710.80 | 717.00 | 704.60 | 724.30 |
| analytics-warm | Transfer bytes | 7 | 2414.00 | 2414.00 | 2414.00 | 2414.00 |
| analytics-warm | Encoded body bytes | 7 | 120948.00 | 120948.00 | 120948.00 | 120948.00 |
| analytics-warm | Decoded body bytes | 7 | 375252.00 | 375252.00 | 375252.00 | 375252.00 |
| analytics-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | Primary API TTFB (ms) | 7 | 6.20 | 7.20 | 5.20 | 9.90 |
| analytics-warm | Primary API response (ms) | 7 | 161.30 | 162.20 | 156.90 | 168.60 |
| analytics-warm | Primary server work (ms) | 7 | 5.74 | 6.78 | 4.82 | 9.19 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 1218.90 | 1231.20 | 1197.00 | 1236.10 |
| dashboard-cold | Transfer bytes | 7 | 103713.00 | 103713.00 | 103713.00 | 103713.00 |
| dashboard-cold | Encoded body bytes | 7 | 101613.00 | 101613.00 | 101613.00 | 101613.00 |
| dashboard-cold | Decoded body bytes | 7 | 330557.00 | 330557.00 | 330557.00 | 330557.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | API transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | Primary API TTFB (ms) | 7 | 2.70 | 2.90 | 2.40 | 3.10 |
| dashboard-cold | Primary API response (ms) | 7 | 166.50 | 168.00 | 156.50 | 169.50 |
| dashboard-cold | Primary server work (ms) | 7 | 0.74 | 0.84 | 0.73 | 1.20 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 101324.00 | 101324.00 | 101324.00 | 101324.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 578.80 | 593.10 | 560.60 | 596.90 |
| dashboard-warm | Transfer bytes | 7 | 2114.00 | 2114.00 | 2114.00 | 2114.00 |
| dashboard-warm | Encoded body bytes | 7 | 101613.00 | 101613.00 | 101613.00 | 101613.00 |
| dashboard-warm | Decoded body bytes | 7 | 330557.00 | 330557.00 | 330557.00 | 330557.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | API transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | Primary API TTFB (ms) | 7 | 1.20 | 1.80 | 1.10 | 2.10 |
| dashboard-warm | Primary API response (ms) | 7 | 163.50 | 175.50 | 157.10 | 179.00 |
| dashboard-warm | Primary server work (ms) | 7 | 0.75 | 0.75 | 0.72 | 1.23 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 1562.70 | 1572.80 | 1540.40 | 1585.40 |
| orders-cold | Transfer bytes | 7 | 105438.00 | 105438.00 | 105438.00 | 105438.00 |
| orders-cold | Encoded body bytes | 7 | 102738.00 | 102738.00 | 102738.00 | 102738.00 |
| orders-cold | Decoded body bytes | 7 | 335324.00 | 335324.00 | 335324.00 | 335324.00 |
| orders-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | API transfer bytes | 7 | 1400.00 | 1400.00 | 1400.00 | 1400.00 |
| orders-cold | Primary API TTFB (ms) | 7 | 1.40 | 1.70 | 1.20 | 2.30 |
| orders-cold | Primary API response (ms) | 7 | 161.80 | 164.50 | 158.50 | 168.50 |
| orders-cold | Primary server work (ms) | 7 | 0.92 | 1.06 | 0.86 | 1.18 |
| orders-cold | JS/CSS transfer bytes | 7 | 102224.00 | 102224.00 | 102224.00 | 102224.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 749.30 | 756.10 | 737.80 | 763.70 |
| orders-warm | Transfer bytes | 7 | 2414.00 | 2414.00 | 2414.00 | 2414.00 |
| orders-warm | Encoded body bytes | 7 | 102738.00 | 102738.00 | 102738.00 | 102738.00 |
| orders-warm | Decoded body bytes | 7 | 335324.00 | 335324.00 | 335324.00 | 335324.00 |
| orders-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | Primary API TTFB (ms) | 7 | 1.40 | 1.80 | 1.20 | 2.60 |
| orders-warm | Primary API response (ms) | 7 | 160.20 | 162.10 | 158.00 | 165.90 |
| orders-warm | Primary server work (ms) | 7 | 0.89 | 1.10 | 0.85 | 1.52 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 1632.70 | 1648.30 | 1613.90 | 1661.70 |
| products-cold | Transfer bytes | 7 | 123160.00 | 123160.00 | 120748.00 | 123160.00 |
| products-cold | Encoded body bytes | 7 | 119860.00 | 119860.00 | 117748.00 | 119860.00 |
| products-cold | Decoded body bytes | 7 | 391615.00 | 391615.00 | 389503.00 | 391615.00 |
| products-cold | Fixture transfer bytes | 7 | 7130.00 | 7130.00 | 4718.00 | 7130.00 |
| products-cold | API transfer bytes | 7 | 1714.00 | 1714.00 | 1714.00 | 1714.00 |
| products-cold | Primary API TTFB (ms) | 7 | 1.80 | 2.10 | 1.60 | 2.40 |
| products-cold | Primary API response (ms) | 7 | 161.20 | 165.30 | 155.50 | 179.50 |
| products-cold | Primary server work (ms) | 7 | 1.37 | 1.55 | 1.19 | 1.92 |
| products-cold | JS/CSS transfer bytes | 7 | 112502.00 | 112502.00 | 112502.00 | 112502.00 |
| products-cold | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 448.60 | 453.60 | 440.50 | 454.30 |
| products-full-catalog-cold | Transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| products-full-catalog-cold | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | API transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | Primary API TTFB (ms) | 7 | 29.70 | 31.50 | 26.30 | 38.60 |
| products-full-catalog-cold | Primary API response (ms) | 7 | 403.40 | 405.30 | 397.20 | 409.60 |
| products-full-catalog-cold | Primary server work (ms) | 7 | 29.24 | 30.89 | 25.78 | 38.03 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 1014.10 | 1033.70 | 940.30 | 1042.50 |
| products-warm | Transfer bytes | 7 | 3014.00 | 3314.00 | 3014.00 | 3614.00 |
| products-warm | Encoded body bytes | 7 | 117748.00 | 119860.00 | 117748.00 | 121950.00 |
| products-warm | Decoded body bytes | 7 | 389503.00 | 391615.00 | 389503.00 | 393705.00 |
| products-warm | Fixture transfer bytes | 7 | 600.00 | 900.00 | 600.00 | 1200.00 |
| products-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| products-warm | Primary API TTFB (ms) | 7 | 1.80 | 2.00 | 1.60 | 2.20 |
| products-warm | Primary API response (ms) | 7 | 157.70 | 161.60 | 156.90 | 165.20 |
| products-warm | Primary server work (ms) | 7 | 1.34 | 1.55 | 1.23 | 1.81 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 10.00 | 11.00 | 10.00 | 12.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 4.00 | 5.00 | 4.00 | 6.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 226.50 | 230.80 | 213.30 | 236.20 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| products-full-catalog-warm | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | API transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Primary API TTFB (ms) | 7 | 29.40 | 30.20 | 25.10 | 37.10 |
| products-full-catalog-warm | Primary API response (ms) | 7 | 164.60 | 170.10 | 158.20 | 172.70 |
| products-full-catalog-warm | Primary server work (ms) | 7 | 28.93 | 29.68 | 24.59 | 36.63 |
| products-full-catalog-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-warm | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |

## Coverage

- analytics: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- dashboard: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- orders: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- products: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

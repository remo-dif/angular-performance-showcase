# HTTP cache measurement summary

- gitSha: 4fd98324bf72ee6a69e3aa3e603d78ac6af32472
- date: 2026-12-22T08:39:38.478Z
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
- buildMs: 6573.828299999999
- brotliQuality: 6
- brotliPreparationMs: 1663.1571
- brotliOriginalBytes: 4192162
- brotliEncodedBytes: 556776
- serverPreparationMs: 159.20550000000003
- brotliBuildHits: 414
- brotliRuntimeFallbacks: 0

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 1610.20 | 1613.60 | 1574.80 | 1621.70 |
| analytics-cold | Transfer bytes | 7 | 123648.00 | 123648.00 | 123648.00 | 123648.00 |
| analytics-cold | Encoded body bytes | 7 | 120948.00 | 120948.00 | 120948.00 | 120948.00 |
| analytics-cold | Decoded body bytes | 7 | 375252.00 | 375252.00 | 375252.00 | 375252.00 |
| analytics-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | API transfer bytes | 7 | 20240.00 | 20240.00 | 20240.00 | 20240.00 |
| analytics-cold | Primary API TTFB (ms) | 7 | 6.50 | 7.50 | 5.30 | 7.80 |
| analytics-cold | Primary API response (ms) | 7 | 255.70 | 257.30 | 249.80 | 258.20 |
| analytics-cold | Primary server work (ms) | 7 | 5.82 | 6.99 | 4.90 | 7.29 |
| analytics-cold | JS/CSS transfer bytes | 7 | 101594.00 | 101594.00 | 101594.00 | 101594.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 708.20 | 725.50 | 695.60 | 726.10 |
| analytics-warm | Transfer bytes | 7 | 2414.00 | 2414.00 | 2414.00 | 2414.00 |
| analytics-warm | Encoded body bytes | 7 | 120948.00 | 120948.00 | 120948.00 | 120948.00 |
| analytics-warm | Decoded body bytes | 7 | 375252.00 | 375252.00 | 375252.00 | 375252.00 |
| analytics-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | Primary API TTFB (ms) | 7 | 5.90 | 6.90 | 5.20 | 12.40 |
| analytics-warm | Primary API response (ms) | 7 | 158.90 | 162.10 | 157.20 | 166.30 |
| analytics-warm | Primary server work (ms) | 7 | 5.39 | 6.33 | 4.69 | 11.65 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 1227.10 | 1240.70 | 1199.40 | 1326.30 |
| dashboard-cold | Transfer bytes | 7 | 103713.00 | 103713.00 | 103713.00 | 103713.00 |
| dashboard-cold | Encoded body bytes | 7 | 101613.00 | 101613.00 | 101613.00 | 101613.00 |
| dashboard-cold | Decoded body bytes | 7 | 330557.00 | 330557.00 | 330557.00 | 330557.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | API transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | Primary API TTFB (ms) | 7 | 3.00 | 3.70 | 2.60 | 4.30 |
| dashboard-cold | Primary API response (ms) | 7 | 162.60 | 164.00 | 153.30 | 172.30 |
| dashboard-cold | Primary server work (ms) | 7 | 1.23 | 1.33 | 0.72 | 2.19 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 101324.00 | 101324.00 | 101324.00 | 101324.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 589.60 | 621.90 | 558.00 | 630.10 |
| dashboard-warm | Transfer bytes | 7 | 2114.00 | 2114.00 | 2114.00 | 2114.00 |
| dashboard-warm | Encoded body bytes | 7 | 101613.00 | 101613.00 | 101613.00 | 101613.00 |
| dashboard-warm | Decoded body bytes | 7 | 330557.00 | 330557.00 | 330557.00 | 330557.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | API transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | Primary API TTFB (ms) | 7 | 1.40 | 2.10 | 1.10 | 2.10 |
| dashboard-warm | Primary API response (ms) | 7 | 163.60 | 173.50 | 159.80 | 178.70 |
| dashboard-warm | Primary server work (ms) | 7 | 0.79 | 1.05 | 0.72 | 1.15 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 1548.60 | 1552.50 | 1530.20 | 1562.30 |
| orders-cold | Transfer bytes | 7 | 105438.00 | 105438.00 | 105438.00 | 105438.00 |
| orders-cold | Encoded body bytes | 7 | 102738.00 | 102738.00 | 102738.00 | 102738.00 |
| orders-cold | Decoded body bytes | 7 | 335324.00 | 335324.00 | 335324.00 | 335324.00 |
| orders-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | API transfer bytes | 7 | 1400.00 | 1400.00 | 1400.00 | 1400.00 |
| orders-cold | Primary API TTFB (ms) | 7 | 1.40 | 2.00 | 1.30 | 2.60 |
| orders-cold | Primary API response (ms) | 7 | 160.50 | 161.80 | 156.80 | 167.60 |
| orders-cold | Primary server work (ms) | 7 | 0.97 | 1.03 | 0.91 | 1.89 |
| orders-cold | JS/CSS transfer bytes | 7 | 102224.00 | 102224.00 | 102224.00 | 102224.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 730.20 | 734.30 | 712.70 | 738.40 |
| orders-warm | Transfer bytes | 7 | 2414.00 | 2414.00 | 2414.00 | 2414.00 |
| orders-warm | Encoded body bytes | 7 | 102738.00 | 102738.00 | 102738.00 | 102738.00 |
| orders-warm | Decoded body bytes | 7 | 335324.00 | 335324.00 | 335324.00 | 335324.00 |
| orders-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | Primary API TTFB (ms) | 7 | 1.50 | 1.80 | 1.40 | 2.20 |
| orders-warm | Primary API response (ms) | 7 | 160.70 | 162.50 | 156.90 | 167.40 |
| orders-warm | Primary server work (ms) | 7 | 0.98 | 1.14 | 0.90 | 1.64 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 1637.70 | 1655.70 | 1614.70 | 1661.30 |
| products-cold | Transfer bytes | 7 | 123160.00 | 123160.00 | 120748.00 | 123160.00 |
| products-cold | Encoded body bytes | 7 | 119860.00 | 119860.00 | 117748.00 | 119860.00 |
| products-cold | Decoded body bytes | 7 | 391615.00 | 391615.00 | 389503.00 | 391615.00 |
| products-cold | Fixture transfer bytes | 7 | 7130.00 | 7130.00 | 4718.00 | 7130.00 |
| products-cold | API transfer bytes | 7 | 1714.00 | 1714.00 | 1714.00 | 1714.00 |
| products-cold | Primary API TTFB (ms) | 7 | 2.00 | 2.30 | 1.60 | 2.90 |
| products-cold | Primary API response (ms) | 7 | 160.80 | 168.20 | 157.20 | 170.40 |
| products-cold | Primary server work (ms) | 7 | 1.49 | 1.92 | 1.20 | 2.47 |
| products-cold | JS/CSS transfer bytes | 7 | 112502.00 | 112502.00 | 112502.00 | 112502.00 |
| products-cold | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 450.60 | 456.00 | 446.60 | 456.10 |
| products-full-catalog-cold | Transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| products-full-catalog-cold | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | API transfer bytes | 7 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| products-full-catalog-cold | Primary API TTFB (ms) | 7 | 31.20 | 35.10 | 27.00 | 45.30 |
| products-full-catalog-cold | Primary API response (ms) | 7 | 403.00 | 406.10 | 396.00 | 411.50 |
| products-full-catalog-cold | Primary server work (ms) | 7 | 30.75 | 34.30 | 26.54 | 44.53 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 1007.00 | 1028.70 | 979.50 | 1048.70 |
| products-warm | Transfer bytes | 7 | 3014.00 | 3314.00 | 3014.00 | 3314.00 |
| products-warm | Encoded body bytes | 7 | 117748.00 | 119860.00 | 117748.00 | 119860.00 |
| products-warm | Decoded body bytes | 7 | 389503.00 | 391615.00 | 389503.00 | 391615.00 |
| products-warm | Fixture transfer bytes | 7 | 600.00 | 900.00 | 600.00 | 900.00 |
| products-warm | API transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| products-warm | Primary API TTFB (ms) | 7 | 1.80 | 2.30 | 1.50 | 2.50 |
| products-warm | Primary API response (ms) | 7 | 157.40 | 163.70 | 156.70 | 167.60 |
| products-warm | Primary server work (ms) | 7 | 1.40 | 1.95 | 1.19 | 1.95 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 10.00 | 11.00 | 10.00 | 11.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 4.00 | 5.00 | 4.00 | 5.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 223.80 | 228.20 | 221.50 | 238.20 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Encoded body bytes | 7 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| products-full-catalog-warm | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-warm | Fixture transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | API transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Primary API TTFB (ms) | 7 | 28.50 | 31.50 | 25.30 | 38.50 |
| products-full-catalog-warm | Primary API response (ms) | 7 | 162.50 | 167.10 | 157.40 | 178.50 |
| products-full-catalog-warm | Primary server work (ms) | 7 | 28.07 | 30.94 | 24.85 | 38.07 |
| products-full-catalog-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-warm | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |

## Coverage

- analytics: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- dashboard: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- orders: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- products: 7/7 complete pairs. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

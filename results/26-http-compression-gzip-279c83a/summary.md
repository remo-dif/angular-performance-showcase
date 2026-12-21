# HTTP cache measurement summary

- gitSha: 279c83aff5c259174270756ef636c0f3b0639f78
- date: 2026-12-21T20:45:18.357Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- cacheBenchmark: true
- httpCompression: gzip
- serverPreparationMs: 401.84889999999996

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 1619.50 | 1649.70 | 1616.10 | 1655.20 |
| analytics-cold | Transfer bytes | 7 | 127842.00 | 127842.00 | 127842.00 | 127842.00 |
| analytics-cold | Encoded body bytes | 7 | 125142.00 | 125142.00 | 125142.00 | 125142.00 |
| analytics-cold | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-cold | Fixture transfer bytes | 7 | 20358.00 | 20358.00 | 20358.00 | 20358.00 |
| analytics-cold | JS/CSS transfer bytes | 7 | 105463.00 | 105463.00 | 105463.00 | 105463.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 716.80 | 728.20 | 695.80 | 742.40 |
| analytics-warm | Transfer bytes | 7 | 2621.00 | 2621.00 | 2621.00 | 2621.00 |
| analytics-warm | Encoded body bytes | 7 | 125142.00 | 125142.00 | 125142.00 | 125142.00 |
| analytics-warm | Decoded body bytes | 7 | 375274.00 | 375274.00 | 375274.00 | 375274.00 |
| analytics-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 1235.10 | 1245.80 | 1214.70 | 1267.00 |
| dashboard-cold | Transfer bytes | 7 | 107803.00 | 107803.00 | 107803.00 | 107803.00 |
| dashboard-cold | Encoded body bytes | 7 | 105703.00 | 105703.00 | 105703.00 | 105703.00 |
| dashboard-cold | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 105207.00 | 105207.00 | 105207.00 | 105207.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 562.30 | 574.50 | 558.00 | 587.40 |
| dashboard-warm | Transfer bytes | 7 | 2321.00 | 2321.00 | 2321.00 | 2321.00 |
| dashboard-warm | Encoded body bytes | 7 | 105703.00 | 105703.00 | 105703.00 | 105703.00 |
| dashboard-warm | Decoded body bytes | 7 | 330571.00 | 330571.00 | 330571.00 | 330571.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 1559.80 | 1577.30 | 1541.10 | 1696.60 |
| orders-cold | Transfer bytes | 7 | 109606.00 | 109606.00 | 109606.00 | 109606.00 |
| orders-cold | Encoded body bytes | 7 | 106906.00 | 106906.00 | 106906.00 | 106906.00 |
| orders-cold | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-cold | Fixture transfer bytes | 7 | 1451.00 | 1451.00 | 1451.00 | 1451.00 |
| orders-cold | JS/CSS transfer bytes | 7 | 106134.00 | 106134.00 | 106134.00 | 106134.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 732.40 | 756.20 | 727.30 | 787.80 |
| orders-warm | Transfer bytes | 7 | 2621.00 | 2621.00 | 2621.00 | 2621.00 |
| orders-warm | Encoded body bytes | 7 | 106906.00 | 106906.00 | 106906.00 | 106906.00 |
| orders-warm | Decoded body bytes | 7 | 335346.00 | 335346.00 | 335346.00 | 335346.00 |
| orders-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 1654.50 | 1672.10 | 1627.40 | 1676.40 |
| products-cold | Transfer bytes | 7 | 127603.00 | 127603.00 | 125191.00 | 127603.00 |
| products-cold | Encoded body bytes | 7 | 124303.00 | 124303.00 | 122191.00 | 124303.00 |
| products-cold | Decoded body bytes | 7 | 391636.00 | 391636.00 | 389524.00 | 391636.00 |
| products-cold | Fixture transfer bytes | 7 | 9130.00 | 9130.00 | 6718.00 | 9130.00 |
| products-cold | JS/CSS transfer bytes | 7 | 116452.00 | 116452.00 | 116452.00 | 116452.00 |
| products-cold | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 588.10 | 590.50 | 582.90 | 596.10 |
| products-full-catalog-cold | Transfer bytes | 7 | 78060.00 | 78060.00 | 78060.00 | 78060.00 |
| products-full-catalog-cold | Encoded body bytes | 7 | 77760.00 | 77760.00 | 77760.00 | 77760.00 |
| products-full-catalog-cold | Decoded body bytes | 7 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 78060.00 | 78060.00 | 78060.00 | 78060.00 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 1003.60 | 1082.70 | 972.70 | 1157.10 |
| products-warm | Transfer bytes | 7 | 3221.00 | 3521.00 | 3221.00 | 3521.00 |
| products-warm | Encoded body bytes | 7 | 122191.00 | 124303.00 | 122191.00 | 124303.00 |
| products-warm | Decoded body bytes | 7 | 389524.00 | 391636.00 | 389524.00 | 391636.00 |
| products-warm | Fixture transfer bytes | 7 | 1200.00 | 1500.00 | 1200.00 | 1500.00 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 10.00 | 11.00 | 10.00 | 11.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 4.00 | 5.00 | 4.00 | 5.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 229.90 | 232.90 | 224.20 | 233.30 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| products-full-catalog-warm | Encoded body bytes | 7 | 77760.00 | 77760.00 | 77760.00 | 77760.00 |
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

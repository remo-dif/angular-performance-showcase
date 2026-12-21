# HTTP cache measurement summary

- gitSha: 159dded97444469cffcf277257298435b00682f6
- date: 2026-12-21T20:17:20.717Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- cacheBenchmark: true

Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.
Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| analytics-cold | Ready frame (ms) | 7 | 2838.70 | 2849.90 | 2821.30 | 2856.10 |
| analytics-cold | Transfer bytes | 7 | 377974.00 | 377974.00 | 377974.00 | 377974.00 |
| analytics-cold | Fixture transfer bytes | 7 | 45987.00 | 45987.00 | 45987.00 | 45987.00 |
| analytics-cold | JS/CSS transfer bytes | 7 | 327888.00 | 327888.00 | 327888.00 | 327888.00 |
| analytics-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Ready frame (ms) | 7 | 727.60 | 744.90 | 704.50 | 1154.90 |
| analytics-warm | Transfer bytes | 7 | 4699.00 | 4699.00 | 4699.00 | 4699.00 |
| analytics-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| analytics-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| analytics-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| analytics-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| analytics-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| dashboard-cold | Ready frame (ms) | 7 | 2311.80 | 2340.90 | 2298.70 | 2449.00 |
| dashboard-cold | Transfer bytes | 7 | 332671.00 | 332671.00 | 332671.00 | 332671.00 |
| dashboard-cold | Fixture transfer bytes | 7 | 575.00 | 575.00 | 575.00 | 575.00 |
| dashboard-cold | JS/CSS transfer bytes | 7 | 327997.00 | 327997.00 | 327997.00 | 327997.00 |
| dashboard-cold | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Ready frame (ms) | 7 | 567.70 | 589.70 | 558.10 | 594.50 |
| dashboard-warm | Transfer bytes | 7 | 4399.00 | 4399.00 | 4399.00 | 4399.00 |
| dashboard-warm | Fixture transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
| dashboard-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| dashboard-warm | Resources | 7 | 7.00 | 7.00 | 7.00 | 7.00 |
| dashboard-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| dashboard-warm | HTTP 304 responses | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| orders-cold | Ready frame (ms) | 7 | 2667.30 | 2672.70 | 2659.00 | 2691.70 |
| orders-cold | Transfer bytes | 7 | 338046.00 | 338046.00 | 338046.00 | 338046.00 |
| orders-cold | Fixture transfer bytes | 7 | 3912.00 | 3912.00 | 3912.00 | 3912.00 |
| orders-cold | JS/CSS transfer bytes | 7 | 330035.00 | 330035.00 | 330035.00 | 330035.00 |
| orders-cold | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Ready frame (ms) | 7 | 737.20 | 744.80 | 729.70 | 745.00 |
| orders-warm | Transfer bytes | 7 | 4699.00 | 4699.00 | 4699.00 | 4699.00 |
| orders-warm | Fixture transfer bytes | 7 | 600.00 | 600.00 | 600.00 | 600.00 |
| orders-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| orders-warm | Resources | 7 | 9.00 | 9.00 | 9.00 | 9.00 |
| orders-warm | Cache hits (zero transfer) | 7 | 6.00 | 6.00 | 6.00 | 6.00 |
| orders-warm | HTTP 304 responses | 7 | 2.00 | 2.00 | 2.00 | 2.00 |
| products-cold | Ready frame (ms) | 7 | 2945.70 | 2960.60 | 2938.50 | 2988.80 |
| products-cold | Transfer bytes | 7 | 394936.00 | 394936.00 | 392524.00 | 394936.00 |
| products-cold | Fixture transfer bytes | 7 | 19911.00 | 19911.00 | 17499.00 | 19911.00 |
| products-cold | JS/CSS transfer bytes | 7 | 370926.00 | 370926.00 | 370926.00 | 370926.00 |
| products-cold | Resources | 7 | 11.00 | 11.00 | 10.00 | 11.00 |
| products-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Ready frame (ms) | 7 | 6120.80 | 6126.00 | 6112.10 | 6133.80 |
| products-full-catalog-cold | Transfer bytes | 7 | 1211056.00 | 1211056.00 | 1211056.00 | 1211056.00 |
| products-full-catalog-cold | Fixture transfer bytes | 7 | 1211056.00 | 1211056.00 | 1211056.00 | 1211056.00 |
| products-full-catalog-cold | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | Resources | 7 | 1.00 | 1.00 | 1.00 | 1.00 |
| products-full-catalog-cold | Cache hits (zero transfer) | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-full-catalog-cold | HTTP 304 responses | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Ready frame (ms) | 7 | 920.60 | 942.90 | 912.80 | 969.30 |
| products-warm | Transfer bytes | 7 | 5599.00 | 5599.00 | 5599.00 | 5599.00 |
| products-warm | Fixture transfer bytes | 7 | 1500.00 | 1500.00 | 1500.00 | 1500.00 |
| products-warm | JS/CSS transfer bytes | 7 | 0.00 | 0.00 | 0.00 | 0.00 |
| products-warm | Resources | 7 | 11.00 | 11.00 | 11.00 | 11.00 |
| products-warm | Cache hits (zero transfer) | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-warm | HTTP 304 responses | 7 | 5.00 | 5.00 | 5.00 | 5.00 |
| products-full-catalog-warm | Ready frame (ms) | 7 | 219.70 | 222.00 | 213.70 | 224.30 |
| products-full-catalog-warm | Transfer bytes | 7 | 300.00 | 300.00 | 300.00 | 300.00 |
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

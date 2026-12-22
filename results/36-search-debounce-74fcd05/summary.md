# Server search debounce benchmark

- gitSha: 74fcd05a073ce4988a55ea8fe237e82db490bb2d
- date: 2026-12-22T09:20:41.371Z
- node: v24.20.0
- chrome: 151.0.7922.34
- os: win32 10.0.26300 x64
- cpu: 13th Gen Intel(R) Core(TM) i7-13650HX
- cpuCount: 20
- availableParallelism: 20
- interactionCpuThrottlingRate: 4
- productSearchBenchmark: true
- productSearchDebounceBenchmark: true
- searchDebounceMs: 150
- httpCompression: br
- dataSource: api
- apiBrotliQuality: 6
- buildMs: 12969.7784
- brotliQuality: 11
- brotliPreparationMs: 7943.0799
- brotliOriginalBytes: 4194295
- brotliEncodedBytes: 469290
- serverPreparationMs: 195.91040000000066
- brotliBuildHits: 415
- brotliRuntimeFallbacks: 0

Cold search starts from the preview in a fresh browser context. Warm search repeats the same filter after clearing it in the same document. The interval runs from the first input/change event to the next animation-frame callback with the correct result count, first row and applied filters.
API transfer bytes cover Resource Timing entries completed in the action window. CDP received body bytes also record reported data for canceled requests.
Both modes use HTTP caching and revalidation. Backend searches and summed preparation durations include tagged filtered requests for which SQL and representation preparation finished, even if the browser canceled them. Summed elapsed duration is not CPU time.

| Scenario | Metric | Samples | Median | p75 | Min | Max |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| category-immediate-cold | Ready frame (ms) | 15 | 262.60 | 266.20 | 255.60 | 276.70 |
| category-immediate-cold | Last input to ready frame (ms) | 15 | 262.60 | 266.20 | 255.60 | 276.70 |
| category-immediate-cold | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-immediate-cold | Summed backend preparation (ms) | 15 | 6.93 | 8.19 | 5.70 | 8.88 |
| category-immediate-cold | API transfer bytes | 15 | 10459.00 | 10459.00 | 10459.00 | 10459.00 |
| category-immediate-cold | API encoded body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-immediate-cold | API decoded body bytes | 15 | 233171.00 | 233171.00 | 233171.00 | 233171.00 |
| category-immediate-cold | CDP received body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-immediate-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-immediate-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-immediate-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-immediate-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-immediate-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-immediate-warm | Ready frame (ms) | 15 | 207.40 | 212.80 | 199.40 | 217.70 |
| category-immediate-warm | Last input to ready frame (ms) | 15 | 207.40 | 212.80 | 199.40 | 217.70 |
| category-immediate-warm | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-immediate-warm | Summed backend preparation (ms) | 15 | 7.03 | 7.99 | 6.32 | 11.20 |
| category-immediate-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| category-immediate-warm | API encoded body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-immediate-warm | API decoded body bytes | 15 | 233171.00 | 233171.00 | 233171.00 | 233171.00 |
| category-immediate-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-immediate-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-immediate-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-immediate-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-immediate-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-immediate-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-cold | Ready frame (ms) | 15 | 261.50 | 266.90 | 255.20 | 273.00 |
| category-debounced-cold | Last input to ready frame (ms) | 15 | 261.50 | 266.90 | 255.20 | 273.00 |
| category-debounced-cold | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-debounced-cold | Summed backend preparation (ms) | 15 | 7.13 | 7.67 | 5.70 | 9.99 |
| category-debounced-cold | API transfer bytes | 15 | 10459.00 | 10459.00 | 10459.00 | 10459.00 |
| category-debounced-cold | API encoded body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-debounced-cold | API decoded body bytes | 15 | 233171.00 | 233171.00 | 233171.00 | 233171.00 |
| category-debounced-cold | CDP received body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-debounced-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-debounced-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-warm | Ready frame (ms) | 15 | 209.20 | 214.60 | 200.30 | 217.30 |
| category-debounced-warm | Last input to ready frame (ms) | 15 | 209.20 | 214.60 | 200.30 | 217.30 |
| category-debounced-warm | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-debounced-warm | Summed backend preparation (ms) | 15 | 7.22 | 8.05 | 5.62 | 9.34 |
| category-debounced-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| category-debounced-warm | API encoded body bytes | 15 | 10159.00 | 10159.00 | 10159.00 | 10159.00 |
| category-debounced-warm | API decoded body bytes | 15 | 233171.00 | 233171.00 | 233171.00 | 233171.00 |
| category-debounced-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-debounced-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| category-debounced-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| category-debounced-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-cold | Ready frame (ms) | 15 | 206.30 | 211.30 | 193.60 | 217.10 |
| narrow-search-immediate-cold | Last input to ready frame (ms) | 15 | 206.30 | 211.30 | 193.60 | 217.10 |
| narrow-search-immediate-cold | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-immediate-cold | Summed backend preparation (ms) | 15 | 0.65 | 0.70 | 0.62 | 1.99 |
| narrow-search-immediate-cold | API transfer bytes | 15 | 540.00 | 540.00 | 540.00 | 540.00 |
| narrow-search-immediate-cold | API encoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-immediate-cold | API decoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-immediate-cold | CDP received body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-immediate-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-immediate-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-warm | Ready frame (ms) | 15 | 197.20 | 202.80 | 186.40 | 205.70 |
| narrow-search-immediate-warm | Last input to ready frame (ms) | 15 | 197.20 | 202.80 | 186.40 | 205.70 |
| narrow-search-immediate-warm | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-immediate-warm | Summed backend preparation (ms) | 15 | 0.72 | 1.35 | 0.61 | 2.05 |
| narrow-search-immediate-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| narrow-search-immediate-warm | API encoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-immediate-warm | API decoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-immediate-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-immediate-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-immediate-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-immediate-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-cold | Ready frame (ms) | 15 | 356.70 | 359.80 | 344.10 | 364.10 |
| narrow-search-debounced-cold | Last input to ready frame (ms) | 15 | 356.70 | 359.80 | 344.10 | 364.10 |
| narrow-search-debounced-cold | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-debounced-cold | Summed backend preparation (ms) | 15 | 0.72 | 1.44 | 0.60 | 2.31 |
| narrow-search-debounced-cold | API transfer bytes | 15 | 540.00 | 540.00 | 540.00 | 540.00 |
| narrow-search-debounced-cold | API encoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-debounced-cold | API decoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-debounced-cold | CDP received body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-debounced-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-debounced-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-warm | Ready frame (ms) | 15 | 351.20 | 358.60 | 339.10 | 360.50 |
| narrow-search-debounced-warm | Last input to ready frame (ms) | 15 | 351.20 | 358.60 | 339.10 | 360.50 |
| narrow-search-debounced-warm | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-debounced-warm | Summed backend preparation (ms) | 15 | 0.71 | 0.94 | 0.60 | 2.08 |
| narrow-search-debounced-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| narrow-search-debounced-warm | API encoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-debounced-warm | API decoded body bytes | 15 | 240.00 | 240.00 | 240.00 | 240.00 |
| narrow-search-debounced-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-debounced-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| narrow-search-debounced-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| narrow-search-debounced-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-immediate-cold | Ready frame (ms) | 15 | 333.60 | 337.30 | 315.40 | 340.60 |
| three-keys-selective-immediate-cold | Last input to ready frame (ms) | 15 | 207.80 | 210.60 | 193.60 | 217.30 |
| three-keys-selective-immediate-cold | Completed backend searches | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-selective-immediate-cold | Summed backend preparation (ms) | 15 | 19.48 | 24.24 | 16.79 | 29.58 |
| three-keys-selective-immediate-cold | API transfer bytes | 15 | 713.00 | 713.00 | 713.00 | 713.00 |
| three-keys-selective-immediate-cold | API encoded body bytes | 15 | 413.00 | 413.00 | 413.00 | 413.00 |
| three-keys-selective-immediate-cold | API decoded body bytes | 15 | 3622.00 | 3622.00 | 3622.00 | 3622.00 |
| three-keys-selective-immediate-cold | CDP received body bytes | 15 | 413.00 | 413.00 | 413.00 | 413.00 |
| three-keys-selective-immediate-cold | API requests | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-selective-immediate-cold | Canceled requests | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| three-keys-selective-immediate-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-immediate-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-immediate-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-immediate-warm | Ready frame (ms) | 15 | 329.40 | 336.30 | 322.60 | 340.50 |
| three-keys-selective-immediate-warm | Last input to ready frame (ms) | 15 | 206.20 | 207.90 | 191.80 | 213.50 |
| three-keys-selective-immediate-warm | Completed backend searches | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-selective-immediate-warm | Summed backend preparation (ms) | 15 | 19.05 | 20.52 | 14.99 | 24.43 |
| three-keys-selective-immediate-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| three-keys-selective-immediate-warm | API encoded body bytes | 15 | 413.00 | 413.00 | 413.00 | 413.00 |
| three-keys-selective-immediate-warm | API decoded body bytes | 15 | 3622.00 | 3622.00 | 3622.00 | 3622.00 |
| three-keys-selective-immediate-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-immediate-warm | API requests | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-selective-immediate-warm | Canceled requests | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| three-keys-selective-immediate-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-selective-immediate-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-immediate-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-cold | Ready frame (ms) | 15 | 483.30 | 486.90 | 470.10 | 502.00 |
| three-keys-selective-debounced-cold | Last input to ready frame (ms) | 15 | 353.80 | 360.20 | 348.00 | 368.90 |
| three-keys-selective-debounced-cold | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-selective-debounced-cold | Summed backend preparation (ms) | 15 | 1.52 | 1.92 | 1.28 | 3.01 |
| three-keys-selective-debounced-cold | API transfer bytes | 15 | 713.00 | 713.00 | 713.00 | 713.00 |
| three-keys-selective-debounced-cold | API encoded body bytes | 15 | 413.00 | 413.00 | 413.00 | 413.00 |
| three-keys-selective-debounced-cold | API decoded body bytes | 15 | 3622.00 | 3622.00 | 3622.00 | 3622.00 |
| three-keys-selective-debounced-cold | CDP received body bytes | 15 | 413.00 | 413.00 | 413.00 | 413.00 |
| three-keys-selective-debounced-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-selective-debounced-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-warm | Ready frame (ms) | 15 | 478.70 | 485.60 | 469.90 | 490.50 |
| three-keys-selective-debounced-warm | Last input to ready frame (ms) | 15 | 351.20 | 357.30 | 346.10 | 365.00 |
| three-keys-selective-debounced-warm | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-selective-debounced-warm | Summed backend preparation (ms) | 15 | 1.49 | 1.80 | 1.35 | 2.12 |
| three-keys-selective-debounced-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| three-keys-selective-debounced-warm | API encoded body bytes | 15 | 413.00 | 413.00 | 413.00 | 413.00 |
| three-keys-selective-debounced-warm | API decoded body bytes | 15 | 3622.00 | 3622.00 | 3622.00 | 3622.00 |
| three-keys-selective-debounced-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-selective-debounced-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-selective-debounced-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-selective-debounced-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-immediate-cold | Ready frame (ms) | 15 | 600.10 | 609.30 | 581.90 | 622.90 |
| three-keys-immediate-cold | Last input to ready frame (ms) | 15 | 477.80 | 480.70 | 456.30 | 488.80 |
| three-keys-immediate-cold | Completed backend searches | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-immediate-cold | Summed backend preparation (ms) | 15 | 101.53 | 117.37 | 87.95 | 137.87 |
| three-keys-immediate-cold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| three-keys-immediate-cold | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-immediate-cold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| three-keys-immediate-cold | CDP received body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-immediate-cold | API requests | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-immediate-cold | Canceled requests | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| three-keys-immediate-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-immediate-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-immediate-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-immediate-warm | Ready frame (ms) | 15 | 371.70 | 379.00 | 348.60 | 387.60 |
| three-keys-immediate-warm | Last input to ready frame (ms) | 15 | 248.90 | 251.30 | 232.20 | 259.90 |
| three-keys-immediate-warm | Completed backend searches | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-immediate-warm | Summed backend preparation (ms) | 15 | 99.90 | 112.68 | 89.99 | 138.72 |
| three-keys-immediate-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| three-keys-immediate-warm | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-immediate-warm | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| three-keys-immediate-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-immediate-warm | API requests | 15 | 3.00 | 3.00 | 3.00 | 3.00 |
| three-keys-immediate-warm | Canceled requests | 15 | 2.00 | 2.00 | 2.00 | 2.00 |
| three-keys-immediate-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-immediate-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-immediate-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-debounced-cold | Ready frame (ms) | 15 | 748.90 | 758.50 | 727.50 | 774.40 |
| three-keys-debounced-cold | Last input to ready frame (ms) | 15 | 620.40 | 627.90 | 607.30 | 649.90 |
| three-keys-debounced-cold | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-debounced-cold | Summed backend preparation (ms) | 15 | 35.89 | 39.52 | 23.96 | 42.73 |
| three-keys-debounced-cold | API transfer bytes | 15 | 50614.00 | 50614.00 | 50614.00 | 50614.00 |
| three-keys-debounced-cold | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-debounced-cold | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| three-keys-debounced-cold | CDP received body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-debounced-cold | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-debounced-cold | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-debounced-cold | HTTP 304 responses | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-debounced-cold | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-debounced-cold | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-debounced-warm | Ready frame (ms) | 15 | 535.30 | 548.60 | 494.10 | 559.30 |
| three-keys-debounced-warm | Last input to ready frame (ms) | 15 | 409.30 | 418.70 | 378.50 | 434.80 |
| three-keys-debounced-warm | Completed backend searches | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-debounced-warm | Summed backend preparation (ms) | 15 | 34.04 | 39.14 | 24.47 | 45.17 |
| three-keys-debounced-warm | API transfer bytes | 15 | 300.00 | 300.00 | 300.00 | 300.00 |
| three-keys-debounced-warm | API encoded body bytes | 15 | 50314.00 | 50314.00 | 50314.00 | 50314.00 |
| three-keys-debounced-warm | API decoded body bytes | 15 | 1210756.00 | 1210756.00 | 1210756.00 | 1210756.00 |
| three-keys-debounced-warm | CDP received body bytes | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-debounced-warm | API requests | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-debounced-warm | Canceled requests | 15 | 0.00 | 0.00 | 0.00 | 0.00 |
| three-keys-debounced-warm | HTTP 304 responses | 15 | 1.00 | 1.00 | 1.00 | 1.00 |
| three-keys-debounced-warm | Long tasks | 15 | 0.00 | 0.00 | 0.00 | 1.00 |
| three-keys-debounced-warm | Blocking (ms) | 15 | 0.00 | 0.00 | 0.00 | 4.00 |

## Coverage

- category: 15/15 complete pairs. Expected 1000 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- narrow-search: 15/15 complete pairs. Expected 1 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- three-keys-selective: 15/15 complete pairs. Expected 15 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.
- three-keys: 15/15 complete pairs. Expected 5000 products. Network: {"urlPattern":"","latency":150,"downloadThroughput":204800,"uploadThroughput":84375}.

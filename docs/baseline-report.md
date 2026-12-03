# Baseline report

Measured commit `f98e2890f0cec73884eacdbd34b5eea1ca52371c`.
The [generated summary](../results/f98e2890f0cec73884eacdbd34b5eea1ca52371c/summary.md)
contains the machine details, ranges, and per-chunk bundle sizes.

## Lighthouse mobile simulation

| Route | Median performance score | Median LCP (ms) | Median total blocking time (ms) |
| --- | ---: | ---: | ---: |
| Dashboard | 89 | 3004.86 | 27.00 |
| Products | 60 | 23330.84 | 395.00 |
| Analytics | 70 | 9262.35 | 58.00 |

## Desktop Chromium interactions

| Action | Median to ready frame (ms) | Min (ms) | Max (ms) |
| --- | ---: | ---: | ---: |
| Search keystroke | 41.80 | 40.80 | 43.00 |
| Category change | 82.40 | 79.90 | 85.30 |
| Products to Analytics navigation | 37.90 | 36.30 | 48.20 |

Each row summarizes seven runs.

## Limits

These are synthetic lab workloads measured on one Windows machine. Lighthouse
simulates mobile throttling. The desktop interaction measurements describe
the time to a DOM-ready frame and do not estimate field INP. Use the same
browser, hardware, and settings when comparing commits. See the
[measurement protocol](measurement-protocol.md) for reproduction steps.

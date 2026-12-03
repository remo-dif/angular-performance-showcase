# Baseline report

Measured source commit `60816f2e0bfcec01df8dd28c40dac19d2793a985`. The [generated summary](../results/01-baseline-60816f2/summary.md) lists the full distributions, per-event coverage, bundle sizes, LCP selectors, Lighthouse version, and throttling configuration.

## Lighthouse mobile simulation

Each route has seven runs. Values below are medians. Full Lighthouse reports are archived locally as gzip files. The committed results retain trimmed audits and resolved settings.

| Route | Score | LCP (ms) | TBT (ms) | Total bytes | DOM elements | Main-thread work (ms) | TTI (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| dashboard | 90.00 | 3002.79 | 25.50 | 385708.00 | 42.00 | 362.04 | 3058.56 |
| products | 59.00 | 23328.90 | 411.50 | 12966564.00 | 75054.00 | 2905.68 | 24956.52 |
| analytics | 70.00 | 9273.74 | 67.00 | 1640573.00 | 41.00 | 437.43 | 9273.74 |

The [original loading baseline](../results/00-baseline-f98e289/summary.md) remains available for Lighthouse comparisons. Lighthouse uses near-deterministic simulated throttling under comparable conditions.

## Chromium interactions at 4× CPU slowdown

Each scenario has 15 repetitions. Every cell with three numbers shows median / p75 / max.

| Action | To ready frame (ms) | Long tasks | Action-window blocking (ms) |
| --- | ---: | ---: | ---: |
| Search `1` | 937.40 / 1005.80 / 1092.60 | 2.00 / 2.00 / 2.00 | 818.00 / 881.00 / 954.00 |
| Type `cat` | 196.20 / 210.40 / 246.10 | 0.00 / 0.00 / 0.00 | 0.00 / 0.00 / 0.00 |
| Select Books | 520.80 / 546.30 / 625.30 | 2.00 / 2.00 / 2.00 | 417.00 / 435.00 / 523.00 |
| Navigate to Analytics | 376.40 / 389.60 / 438.60 | 1.00 / 1.00 / 2.00 | 304.00 / 321.00 / 361.00 |
| Render Orders table | 4197.60 / 4292.40 / 4436.50 | 4.00 / 5.00 / 5.00 | 3738.00 / 3844.00 / 3900.00 |

## Event Timing

Each repetition contributes the longest Event Timing duration with a nonzero
`interactionId`. Entries such as `input` with ID zero are still available
in the per-event diagnostics. Using the same rule across scenarios avoids
choosing a representative event by hand.

| Action | Samples | Median (ms) | p75 (ms) | Max (ms) |
| --- | ---: | ---: | ---: | ---: |
| Search `1` | 15 | 912.00 | 968.00 | 1032.00 |
| Type `cat` | 15 | 56.00 | 64.00 | 80.00 |
| Select Books | 15 | 528.00 | 544.00 | 616.00 |
| Navigate to Analytics | 15 | 384.00 | 392.00 | 440.00 |
| Render Orders table | 15 | 376.00 | 400.00 | 464.00 |

## Limits

These are synthetic lab workloads on one machine. Lighthouse simulates a mobile device, while the interaction tests throttle the desktop CPU on a loopback connection. Event Timing ends at a paint associated with the event. The ready-frame metric can include subsequent asynchronous work, such as fetching orders and rendering the table. The three-key scenario also includes its input pacing. These measurements do not estimate field INP. Use the revised protocol for interaction comparisons. [Measurement protocol](measurement-protocol.md)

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

The table shows keydown for keyboard actions and click for navigation. Each timing cell shows median / p75 / max in milliseconds. The generated summary includes the other recorded events.

| Action | Event | Repetitions with event | Input delay | Processing | Presentation delay | Total duration |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Search `1` | `keydown` | 15 | 0.60 / 0.60 / 4.70 | 2.30 / 3.00 / 11.50 | 908.60 / 965.30 / 1028.30 | 912.00 / 968.00 / 1032.00 |
| Type `cat` | `keydown` | 15 | 1.10 / 1.50 / 2.80 | 2.00 / 2.30 / 3.20 | 52.10 / 61.20 / 75.70 | 56.00 / 64.00 / 80.00 |
| Select Books | `keydown` | 15 | 0.70 / 1.10 / 1.40 | 437.10 / 447.50 / 520.60 | 89.80 / 95.10 / 99.90 | 528.00 / 544.00 / 616.00 |
| Navigate to Analytics | `click` | 15 | 146.60 / 155.10 / 159.30 | 212.50 / 219.20 / 249.00 | 23.30 / 26.20 / 38.10 | 384.00 / 392.00 / 440.00 |
| Render Orders table | `click` | 15 | 139.60 / 154.70 / 177.70 | 212.10 / 222.30 / 257.00 | 27.90 / 30.80 / 41.10 | 376.00 / 400.00 / 464.00 |

## Limits

These are synthetic lab workloads on one machine. Lighthouse simulates a mobile device, while the interaction tests throttle the desktop CPU on a loopback connection. Event Timing ends at a paint associated with the event. The ready-frame metric can include subsequent asynchronous work, such as fetching orders and rendering the table. The three-key scenario also includes its input pacing. These measurements do not estimate field INP. Use the revised protocol for interaction comparisons. [Measurement protocol](measurement-protocol.md)

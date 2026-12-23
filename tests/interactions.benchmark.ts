import { devices, expect, test, type CDPSession, type Page } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";
import { expectedChartPoints } from "./analytics-fixture";
import { savePerformanceTrace, startPerformanceTrace, traceCategories } from "./performance-trace";

const repetitionsPerScenario = 15;
const searchInput = "#search-products";
const productCount = '[data-testid="product-count"]';
const chartNetwork = {
  urlPattern: "",
  latency: 150,
  downloadThroughput: 204800,
  uploadThroughput: 84375,
};
const scenarios = [
  {
    name: "search",
    target: searchInput,
    event: "keydown",
    ready: productCount,
    query: "1",
  },
  {
    name: "search-three-keys",
    target: searchInput,
    event: "keydown",
    ready: productCount,
    query: "cat",
  },
  {
    name: "category",
    target: "#category",
    event: "keydown",
    ready: productCount,
  },
  {
    name: "navigation",
    target: 'a[href="/analytics"]',
    event: "pointerdown",
    ready: "app-analytics h1",
  },
  {
    name: "analytics-chart",
    target: 'a[href="/analytics"]',
    event: "pointerdown",
    ready: '[data-testid="order-chart"]',
  },
  {
    name: "orders-first-page",
    target: 'a[href="/orders"]',
    event: "pointerdown",
    ready: 'app-orders [role="table"]',
  },
] as const;

interface FixtureProduct {
  name: string;
  description: string;
  category: string;
}
type Scenario = (typeof scenarios)[number];
type Readiness =
  | { kind: "rows"; rows: number }
  | { kind: "text"; text: string }
  | { kind: "query"; query: string; text: string }
  | { kind: "chart" };

async function observeAction(
  page: Page,
  scenario: Scenario,
  readiness: Readiness,
) {
  await page.evaluate(
    ({ target, event, ready, readiness }) => {
      const entries: PerformanceEntry[] = [];
      const observer = new PerformanceObserver((list) =>
        entries.push(...list.getEntries()),
      );
      const supported = PerformanceObserver.supportedEntryTypes;
      const eventOptions = { type: "event", durationThreshold: 16 };
      if (supported.includes("event")) observer.observe(eventOptions);
      if (supported.includes("longtask"))
        observer.observe({ type: "longtask" });

      document.querySelector(target)!.addEventListener(
        event,
        (trigger) => {
          const start = trigger.timeStamp;
          const isReady = () => {
            const element = document.querySelector(ready);
            if (readiness.kind === "chart") {
              return Boolean(element?.getAttribute("points"));
            }
            if (readiness.kind === "rows") {
              return (
                Number(element?.getAttribute("aria-rowcount")) === readiness.rows + 1 &&
                Boolean(element?.querySelector('[data-order-id="1"]'))
              );
            }
            if (readiness.kind === "query") {
              if (
                (document.querySelector(target) as HTMLInputElement).value !==
                readiness.query
              )
                return false;
              if (
                element?.getAttribute("data-applied-query") !== readiness.query
              )
                return false;
            }
            return element?.textContent?.trim() === readiness.text;
          };
          const checkFrame = () => {
            if (!isReady()) {
              requestAnimationFrame(checkFrame);
              return;
            }
            requestAnimationFrame(() => {
              const end = performance.mark("benchmark-ready-frame").startTime;
              const durationMs = performance.measure("action-to-ready-frame", {
                start,
                end,
              }).duration;
              Reflect.set(window, "benchmarkReady", true);
              Reflect.set(window, "readBenchmark", () => {
                entries.push(...observer.takeRecords());
                observer.disconnect();
                const events = entries
                  .filter(
                    (entry): entry is PerformanceEventTiming =>
                      entry.entryType === "event" &&
                      entry.startTime >= start &&
                      entry.startTime <= end,
                  )
                  .map((entry) => ({
                    ...entry.toJSON(),
                    inputDelayMs: entry.processingStart - entry.startTime,
                    processingMs: entry.processingEnd - entry.processingStart,
                    presentationDelayMs: Math.max(
                      0,
                      entry.startTime + entry.duration - entry.processingEnd,
                    ),
                    totalDurationMs: entry.duration,
                  }));
                const longTasks = entries
                  .filter(
                    (entry) =>
                      entry.entryType === "longtask" &&
                      entry.startTime < end &&
                      entry.startTime + entry.duration > start,
                  )
                  .map((entry) => ({
                    ...entry.toJSON(),
                    blockingMs: Math.max(
                      0,
                      Math.min(end, entry.startTime + entry.duration) -
                        Math.max(start, entry.startTime + 50),
                    ),
                  }));
                const dataResource =
                  readiness.kind === "chart"
                    ? performance
                        .getEntriesByType("resource")
                        .find(
                          (entry): entry is PerformanceResourceTiming =>
                            entry.startTime >= start &&
                            /\/fixtures\/(orders|analytics-order-totals)\.json$/.test(
                              new URL(entry.name).pathname,
                            ),
                        )
                    : undefined;
                return {
                  startMs: start,
                  ...(dataResource
                    ? {
                        dataResource: dataResource.toJSON(),
                        responseEndToReadyMs: end - dataResource.responseEnd,
                      }
                    : {}),
                  readyFrameMs: end,
                  durationMs,
                  events,
                  longTasks,
                  longTaskCount: longTasks.length,
                  blockingMs: longTasks.reduce(
                    (sum, task) => sum + task.blockingMs,
                    0,
                  ),
                  supportedEntryTypes: supported.filter(
                    (type) => type === "event" || type === "longtask",
                  ),
                };
              });
            });
          };
          requestAnimationFrame(checkFrame);
        },
        { once: true, capture: true },
      );
    },
    {
      target: scenario.target,
      event: scenario.event,
      ready: scenario.ready,
      readiness,
    },
  );
}

for (const scenario of scenarios) {
  test(`measures ${scenario.name}`, async ({ browser, baseURL }) => {
    const environment = JSON.parse(process.env["BENCHMARK_ENVIRONMENT"]!);
    const cpuThrottlingRate =
      environment.interactionCpuThrottlingRate as number;
    const products: FixtureProduct[] = JSON.parse(
      await readFile("generated/products.json", "utf8"),
    );
    let expectedProductCount: number;
    if ("query" in scenario) {
      expectedProductCount = products.filter((product) =>
        [product.name, product.description, product.category].some((value) =>
          value.toLowerCase().includes(scenario.query),
        ),
      ).length;
    } else {
      expectedProductCount = products.filter(
        (product) => product.category === "Books",
      ).length;
    }

    if ("query" in scenario)
      expect(expectedProductCount).toBeGreaterThanOrEqual(2000);
    let readiness: Readiness;
    if (scenario.name === "orders-first-page") {
      const { orders } = JSON.parse(
        await readFile("generated/orders-pages/1.json", "utf8"),
      );
      readiness = { kind: "rows", rows: orders.length };
    } else if (scenario.name === "navigation") {
      readiness = { kind: "text", text: "Analytics Dashboard" };
    } else if (scenario.name === "analytics-chart") {
      readiness = { kind: "chart" };
    } else if ("query" in scenario) {
      readiness = {
        kind: "query",
        query: scenario.query,
        text: `${expectedProductCount} products`,
      };
    } else {
      readiness = { kind: "text", text: `${expectedProductCount} products` };
    }

    const chartPoints = readiness.kind === "chart" ? await expectedChartPoints() : undefined;
    const networkConditions = readiness.kind === "chart" ? chartNetwork : undefined;
    const repetitions: Array<Record<string, unknown>> = [];
    const output = `${process.env["BENCHMARK_OUTPUT"]}/interactions/${scenario.name}.json`;
    const traceOutput = process.env["BENCHMARK_TRACE_OUTPUT"];

    for (let run = 1; run <= repetitionsPerScenario; run++) {
      console.log(
        `Interaction ${scenario.name} ${run}/${repetitionsPerScenario}`,
      );
      const page = await browser.newPage({
        ...devices["Desktop Chrome"],
        baseURL,
      });
      let cdp: CDPSession | undefined;
      const tracePath = traceOutput ? `${traceOutput}/${scenario.name}-${run}.json.gz` : undefined;
      let tracing = false;
      let repetition: Record<string, unknown> = { run, cpuThrottlingRate, networkConditions };
      try {
        cdp = await page.context().newCDPSession(page);
        await cdp.send("Emulation.setCPUThrottlingRate", {
          rate: cpuThrottlingRate,
        });
        await page.goto("/products?search-mode=client", { waitUntil: "load", timeout: 30_000 });
        await expect(page.getByTestId("product-count")).toHaveText(
          `${products.length} products`,
        );
        const loadRemaining = page.getByRole("button", {
          name: "Load remaining products",
        });
        await loadRemaining.click();
        await expect(loadRemaining).toHaveCount(0);
        await page
          .locator(".content-wrapper")
          .evaluate((content) => content.scrollTo(0, 0));
        await expect
          .poll(
            () =>
              page.evaluate(() => {
                const visibleImages = [...document.images].filter((image) => {
                  const rect = image.getBoundingClientRect();
                  return (
                    rect.bottom > 0 &&
                    rect.top < innerHeight &&
                    rect.right > 0 &&
                    rect.left < innerWidth
                  );
                });
                return (
                  visibleImages.length > 0 &&
                  visibleImages.every(
                    (image) => image.complete && image.naturalWidth > 0,
                  )
                );
              }),
            { message: "visible local fixture images loaded", timeout: 15_000 },
          )
          .toBe(true);

        if (networkConditions) {
          await cdp.send("Network.enable");
          await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
          await cdp.send("Network.emulateNetworkConditionsByRule", {
            matchedNetworkConditions: [networkConditions],
          });
        }

        if (tracePath) {
          await startPerformanceTrace(cdp);
          tracing = true;
        }

        const target = page.locator(scenario.target);
        if (scenario.event === "keydown") await target.focus();
        await observeAction(page, scenario, readiness);
        if (scenario.name === "search") await target.press(scenario.query);
        else if (scenario.name === "search-three-keys")
          await target.pressSequentially(scenario.query, { delay: 50 });
        else if (scenario.name === "category") await target.press("ArrowDown");
        else await target.click();

        if (readiness.kind === "chart") {
          await expect(page.locator(scenario.ready)).toHaveAttribute(
            "points",
            chartPoints!,
            { timeout: 30000 },
          );
        } else if (readiness.kind === "rows") {
          await expect(page.locator(scenario.ready)).toHaveAttribute("aria-rowcount", String(readiness.rows + 1));
          await expect(page.locator(`${scenario.ready} [data-order-id="1"]`)).toBeVisible();
        } else {
          await expect(page.locator(scenario.ready)).toHaveText(readiness.text);
        }
        if ("query" in scenario)
          await expect(target).toHaveValue(scenario.query);
        if (scenario.name === "category")
          await expect(target).toHaveValue("Books");
        await expect
          .poll(() =>
            page.evaluate(() => Reflect.get(window, "benchmarkReady")),
          )
          .toBe(true);
        // Event Timing is delivered after paint. This grace period is outside the measurement window.
        const result = await page.evaluate(async () => {
          await new Promise((resolve) => setTimeout(resolve, 200));
          return Reflect.get(window, "readBenchmark")();
        });
        if (networkConditions) {
          expect(result.dataResource?.decodedBodySize).toBeGreaterThan(0);
          expect(result.responseEndToReadyMs).toBeGreaterThanOrEqual(0);
        }
        repetition = { ...repetition, ...result };
      } catch (error) {
        repetition.error = String(error);
      } finally {
        if (tracing && tracePath && cdp) {
          try {
            await savePerformanceTrace(cdp, tracePath);
            repetition.tracePath = tracePath;
          } catch (error) {
            repetition.traceError = String(error);
            repetition.error ??= "Performance trace acquisition failed";
          }
        }
        repetitions.push(repetition);
        await page.close();
        await writeFile(
          output,
          JSON.stringify(
            {
              environment,
              scenario: scenario.name,
              readiness,
              networkConditions,
              ...(traceOutput ? { traceCategories } : {}),
              repetitionsPerScenario,
              repetitions,
            },
            null,
            2,
          ) + "\n",
        );
      }
    }
    expect(
      repetitions.filter((run) => "error" in run),
      "failed repetitions retained in the result",
    ).toEqual([]);
  });
}

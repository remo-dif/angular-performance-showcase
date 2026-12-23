import { devices, expect, test, type BrowserContext } from "@playwright/test";
import { writeFile } from "node:fs/promises";
import { expectedChartPoints } from "./analytics-fixture";

const repetitionsPerScenario = 7;
const networkConditions = {
  urlPattern: "",
  latency: 150,
  downloadThroughput: 204800,
  uploadThroughput: 84375,
};
const routes = ["dashboard", "products", "analytics", "orders"] as const;
type Route = (typeof routes)[number];

interface NetworkRequest {
  url: string;
  status?: number;
  wireStatus?: number;
  fromDiskCache?: boolean;
  servedFromCache?: boolean;
  encodedDataLength?: number;
  cacheControl?: string;
  contentEncoding?: string;
  dataSource?: string;
  serverTiming?: string;
}

interface ResourceSample {
  name: string;
  initiatorType: string;
  transferSize: number;
  encodedBodySize: number;
  decodedBodySize: number;
  responseEnd: number;
  startTime: number;
  requestStart: number;
  responseStart: number;
}

const dataEndpoints: Record<Route, string> = {
  dashboard: "/api/v1/dashboard/summary",
  products: "/api/v1/products/preview",
  analytics: "/api/v1/analytics/order-totals",
  orders: "/api/v1/orders?page=1",
};

function resourcePath(url: string) {
  const parsed = new URL(url);
  return parsed.pathname + parsed.search;
}

function metrics(resources: ResourceSample[], requests: NetworkRequest[], readyMs: number, dataEndpoint: string, startMs = 0) {
  const relevant = resources.filter(resource =>
    resource.startTime >= startMs && resource.responseEnd <= readyMs,
  );
  const transferred = (entries: ResourceSample[]) =>
    entries.reduce((sum, entry) => sum + entry.transferSize, 0);
  const completedNames = new Set(relevant.map(resource => resource.name));
  const data = relevant.find(resource => resourcePath(resource.name) === dataEndpoint);
  const dataRequest = requests.find(request => request.url === data?.name);
  const serverDuration = dataRequest?.serverTiming?.match(/(?:^|,\s*)data;dur=([\d.]+)/)?.[1];
  return {
    dataTransferBytes: transferred(relevant.filter(entry => new URL(entry.name).pathname.startsWith("/api/v1/"))),
    dataTtfbMs: data ? data.responseStart - data.requestStart : undefined,
    dataResponseMs: data ? data.responseEnd - data.requestStart : undefined,
    dataServerMs: serverDuration === undefined ? undefined : Number(serverDuration),
    readyMs: readyMs - startMs,
    transferBytes: transferred(relevant),
    encodedBodyBytes: relevant.reduce((sum, entry) => sum + entry.encodedBodySize, 0),
    decodedBodyBytes: relevant.reduce((sum, entry) => sum + entry.decodedBodySize, 0),
    fixtureTransferBytes: transferred(relevant.filter(entry => new URL(entry.name).pathname.startsWith("/fixtures/"))),
    jsCssTransferBytes: transferred(relevant.filter(entry => /\.(js|css)$/.test(new URL(entry.name).pathname))),
    resourceCount: relevant.length,
    cacheHits: relevant.filter(entry => entry.transferSize === 0 && entry.decodedBodySize > 0).length,
    notModified: requests.filter(entry => completedNames.has(entry.url) && entry.wireStatus === 304).length,
  };
}

async function visit(context: BrowserContext, route: Route, cpuThrottlingRate: number, chartPoints: string, dataSource: string, compression?: string) {
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  const requests = new Map<string, NetworkRequest>();
  const record = (id: string) => {
    if (!requests.has(id)) requests.set(id, { url: "" });
    return requests.get(id)!;
  };
  cdp.on("Network.requestWillBeSent", event => {
    record(event.requestId).url = event.request.url;
  });
  cdp.on("Network.responseReceived", event => {
    const entry = record(event.requestId);
    entry.status = event.response.status;
    entry.fromDiskCache = event.response.fromDiskCache;
    entry.cacheControl = Object.entries(event.response.headers)
      .find(([name]) => name.toLowerCase() === "cache-control")?.[1] as string | undefined;
    entry.contentEncoding = Object.entries(event.response.headers)
      .find(([name]) => name.toLowerCase() === "content-encoding")?.[1] as string | undefined;
    entry.dataSource = Object.entries(event.response.headers)
      .find(([name]) => name.toLowerCase() === "x-data-source")?.[1] as string | undefined;
  });
  cdp.on("Network.responseReceivedExtraInfo", event => {
    const entry = record(event.requestId);
    entry.wireStatus = event.statusCode;
    entry.serverTiming = Object.entries(event.headers)
      .find(([name]) => name.toLowerCase() === "server-timing")?.[1] as string | undefined;
  });
  cdp.on("Network.requestServedFromCache", event => {
    record(event.requestId).servedFromCache = true;
  });
  cdp.on("Network.loadingFinished", event => {
    record(event.requestId).encodedDataLength = event.encodedDataLength;
  });

  try {
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpuThrottlingRate });
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: false });
    await cdp.send("Network.emulateNetworkConditionsByRule", {
      matchedNetworkConditions: [networkConditions],
    });
    await page.addInitScript((routeName) => {
      performance.setResourceTimingBufferSize(1000);
      const isReady = () => {
        switch (routeName) {
          case "dashboard":
            return document.querySelectorAll("app-dashboard .metrics-grid dd").length === 4;
          case "analytics":
            return Boolean(document.querySelector('[data-testid="order-chart"]')?.getAttribute("points"));
          case "orders":
            return document.querySelector('app-orders [role="table"][aria-rowcount="51"] [data-order-id="1"]') !== null;
          case "products": {
            const visible = [...document.querySelectorAll<HTMLImageElement>(".product-list-item img")].filter(img => {
              const rect = img.getBoundingClientRect();
              return rect.bottom > 0 && rect.top < innerHeight;
            });
            return document.querySelector('[data-testid="product-count"]')?.textContent?.trim() === "5000 products" &&
              visible.length > 0 && visible.every(img => img.complete && img.naturalWidth > 0);
          }
        }
      };
      const checkFrame = () => {
        if (isReady()) {
          requestAnimationFrame(() => {
            Reflect.set(window, "cacheReadyMs", performance.now());
          });
        } else {
          requestAnimationFrame(checkFrame);
        }
      };
      requestAnimationFrame(checkFrame);
    }, route);
    await page.goto(route === "products" ? "/products?catalog-mode=full" : `/${route}`, { waitUntil: "commit", timeout: 30000 });
    await page.waitForFunction(() => Number.isFinite(Reflect.get(window, "cacheReadyMs")), undefined, { timeout: 30000 });
    const readyMs = await page.evaluate(() => Reflect.get(window, "cacheReadyMs") as number);

    // Check the independently known fixture output after recording the readiness frame.
    switch (route) {
      case "dashboard":
        await expect(page.getByText("5,000", { exact: true })).toBeVisible();
        await expect(page.getByText("20,000", { exact: true })).toBeVisible();
        break;
      case "products":
        await expect(page.getByTestId("product-count")).toHaveText("5000 products");
        await expect(page.getByRole("button", { name: "Load remaining products" })).toBeVisible();
        break;
      case "analytics":
        await expect(page.getByTestId("order-chart")).toHaveAttribute("points", chartPoints);
        break;
      case "orders":
        await expect(page.getByRole("table", { name: "Orders", exact: true })).toHaveAttribute("aria-rowcount", "51");
        await expect(page.locator('app-orders [data-order-id="1"]')).toBeVisible();
        await expect(page.getByText("20000 orders", { exact: true })).toBeVisible();
        break;
    }

    let fullCatalog: { startMs: number; readyMs: number } | undefined;
    if (route === "products") {
      const loadMore = page.getByRole("button", { name: "Load remaining products" });
      await loadMore.evaluate(button => {
        button.addEventListener("pointerdown", (event) => {
          const startMs = event.timeStamp;
          const checkFrame = () => {
            const loaded = performance.getEntriesByType("resource").some(entry =>
              new URL(entry.name).pathname === "/api/v1/products" && (entry as PerformanceResourceTiming).responseEnd > 0,
            );
            if (!document.body.contains(button) && loaded) {
              requestAnimationFrame(() => Reflect.set(window, "cacheFullCatalog", { startMs, readyMs: performance.now() }));
            } else {
              requestAnimationFrame(checkFrame);
            }
          };
          requestAnimationFrame(checkFrame);
        }, { once: true, capture: true });
      });
      await loadMore.click();
      await expect(loadMore).toHaveCount(0, { timeout: 30000 });
      await page.waitForFunction(() => Boolean(Reflect.get(window, "cacheFullCatalog")), undefined, { timeout: 30000 });
      fullCatalog = await page.evaluate(() => Reflect.get(window, "cacheFullCatalog"));
      await expect(page.getByTestId("product-count")).toHaveText("5000 products");
    }

    const resources = await page.evaluate(() =>
      [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")]
        .filter(entry => new URL(entry.name).origin === location.origin)
        .map(entry => entry.toJSON() as ResourceSample),
    );
    const sameOrigin = [...requests.values()].filter(entry => entry.url.startsWith(new URL(page.url()).origin + "/"));
    if (compression && compression !== "auto") {
      // Verify the actual response variant, including fresh and cached JS/JSON.
      const textResources = resources.filter(resource =>
        resource.decodedBodySize >= 1024 &&
        (resource.initiatorType === "navigation" || new URL(resource.name).pathname.startsWith("/api/v1/") || /\.(js|css|json)$/.test(new URL(resource.name).pathname)),
      );
      expect(textResources.length).toBeGreaterThan(0);
      for (const resource of textResources) {
        const response = sameOrigin.find(request => request.url === resource.name);
        expect(response?.contentEncoding ?? "identity", resource.name).toBe(compression);
      }
    }
    for (const endpoint of [dataEndpoints[route], ...(fullCatalog ? ["/api/v1/products"] : [])]) {
      const request = sameOrigin.find(request => resourcePath(request.url) === endpoint);
      expect(request?.dataSource, endpoint).toBe(dataSource);
      expect(resources.some(resource => resourcePath(resource.name) === endpoint)).toBe(true);
    }
    return {
      initial: metrics(resources, sameOrigin, readyMs, dataEndpoints[route]),
      ...(fullCatalog ? { fullCatalog: metrics(resources, sameOrigin, fullCatalog.readyMs, "/api/v1/products", fullCatalog.startMs) } : {}),
      resources,
      requests: sameOrigin,
    };
  } finally {
    await page.close();
  }
}

for (const route of routes) {
  test(`measures cache ${route}`, async ({ browser, baseURL }) => {
    const environment = JSON.parse(process.env["BENCHMARK_ENVIRONMENT"]!);
    const chartPoints = route === "analytics" ? await expectedChartPoints() : "";
    const repetitions: Array<Record<string, unknown>> = [];
    const output = `${process.env["BENCHMARK_OUTPUT"]}/cache/${route}.json`;

    for (let run = 1; run <= repetitionsPerScenario; run++) {
      console.log(`Cache ${route} pair ${run}/${repetitionsPerScenario}`);
      const context = await browser.newContext({
        ...devices["Desktop Chrome"],
        baseURL,
        serviceWorkers: "block",
      });
      const repetition: Record<string, unknown> = { run };
      try {
        repetition.cold = await visit(context, route, environment.interactionCpuThrottlingRate, chartPoints, environment.dataSource, environment.httpCompression);
        // Same HTTP cache but a fresh document, without a reload or history restoration.
        repetition.warm = await visit(context, route, environment.interactionCpuThrottlingRate, chartPoints, environment.dataSource, environment.httpCompression);
      } catch (error) {
        repetition.error = String(error);
      } finally {
        await context.close();
        repetitions.push(repetition);
        await writeFile(output, JSON.stringify({
          environment, route, networkConditions, repetitionsPerScenario, repetitions,
        }, null, 2) + "\n");
      }
    }
    expect(repetitions.filter(run => "error" in run), "failed cache pairs retained").toEqual([]);
  });
}

import { devices, expect, test, type Browser, type Page } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";

const repetitionsPerScenario = 15;
const networkConditions = { urlPattern: "", latency: 150, downloadThroughput: 204800, uploadThroughput: 84375 };
type Mode = "full" | "paged";
type Scenario = "browse" | "search";
interface FixtureProduct { name: string; category: string; description: string }
interface ProductRequest {
  url: string;
  status?: number;
  wireStatus?: number;
  source?: string;
  canceled?: boolean;
  finished?: boolean;
}

async function observeSearch(page: Page, query: string, count: number, first: string) {
  await page.evaluate(({ query, count, first }) => {
    Reflect.set(window, "paginationSearch", undefined);
    document.querySelector("#search-products")!.addEventListener("input", event => {
      const startMs = event.timeStamp;
      const checkFrame = () => {
        const badge = document.querySelector('[data-testid="product-count"]');
        const row = document.querySelector('[data-product-index="0"]');
        if (badge?.textContent?.trim() === count + " products" &&
            badge.getAttribute("data-applied-query") === query &&
            row?.getAttribute("aria-setsize") === String(count) &&
            row.querySelector(".product-name")?.textContent?.trim() === first) {
          requestAnimationFrame(() => Reflect.set(window, "paginationSearch", { startMs, readyMs: performance.now() }));
        } else requestAnimationFrame(checkFrame);
      };
      requestAnimationFrame(checkFrame);
    }, { once: true, capture: true });
  }, { query, count, first });
}

async function jump(page: Page, index: number, name: string, total: number) {
  return page.getByRole("list", { name: "Product results" }).evaluate((element: HTMLElement, target) =>
    new Promise<{ startMs: number; readyMs: number }>((resolve, reject) => {
      const startMs = performance.now();
      const size = Number.parseFloat(getComputedStyle(element.querySelector(".product-list-item")!).getPropertyValue("--product-item-size"));
      const targetTop = target.index * size;
      const checkFrame = () => {
        if (performance.now() - startMs > 30000) return reject(new Error("Timed out reaching product index " + target.index));
        // In the old preview model the first scroll reaches its end, triggering the full
        // download. Continue to the target offset once the full-height list is available.
        const offset = Math.min(targetTop, element.scrollHeight - element.clientHeight);
        if (Math.abs(element.scrollTop - offset) > 1) element.scrollTop = offset;
        const row = element.querySelector(`[data-product-index="${target.index}"]`);
        const bounds = row?.getBoundingClientRect();
        const viewport = element.getBoundingClientRect();
        if (row?.querySelector(".product-name")?.textContent?.trim() === target.name &&
            row.getAttribute("aria-posinset") === String(target.index + 1) &&
            row.getAttribute("aria-setsize") === String(target.total) &&
            bounds && bounds.top < viewport.bottom && bounds.bottom > viewport.top) {
          requestAnimationFrame(() => resolve({ startMs, readyMs: performance.now() }));
        } else requestAnimationFrame(checkFrame);
      };
      checkFrame();
    }), { index, name, total });
}

async function measureMode(
  browser: Browser, baseURL: string | undefined, mode: Mode, scenario: Scenario,
  products: FixtureProduct[], matches: FixtureProduct[], cpuRate: number, output: Record<string, unknown>,
) {
  const context = await browser.newContext({ ...devices["Desktop Chrome"], baseURL, serviceWorkers: "block" });
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    const requests = new Map<string, ProductRequest>();
    cdp.on("Network.requestWillBeSent", event => {
      if (new URL(event.request.url).pathname.startsWith("/api/v1/products")) requests.set(event.requestId, { url: event.request.url });
    });
    cdp.on("Network.responseReceived", event => {
      const request = requests.get(event.requestId);
      if (request) {
        request.status = event.response.status;
        request.source = Object.entries(event.response.headers).find(([key]) => key.toLowerCase() === "x-data-source")?.[1] as string | undefined;
      }
    });
    cdp.on("Network.responseReceivedExtraInfo", event => {
      const request = requests.get(event.requestId);
      if (request) request.wireStatus = event.statusCode;
    });
    cdp.on("Network.loadingFinished", event => {
      const request = requests.get(event.requestId);
      if (request) request.finished = true;
    });
    cdp.on("Network.loadingFailed", event => {
      const request = requests.get(event.requestId);
      if (request) request.canceled = event.canceled ?? false;
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpuRate });
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: false });
    await cdp.send("Network.emulateNetworkConditionsByRule", { matchedNetworkConditions: [networkConditions] });
    await page.addInitScript(() => {
      performance.setResourceTimingBufferSize(1000);
      const checkFrame = () => {
        const badge = document.querySelector('[data-testid="product-count"]');
        const row = document.querySelector('[data-product-index="0"]');
        if (badge?.textContent?.trim() === "5000 products" && row?.querySelector(".product-name")?.textContent?.trim() === "Product 1" &&
            row.getAttribute("aria-setsize") === "5000") {
          requestAnimationFrame(() => Reflect.set(window, "paginationInitial", performance.now()));
        } else requestAnimationFrame(checkFrame);
      };
      requestAnimationFrame(checkFrame);
    });
    await page.goto(`/products?catalog-mode=${mode}`, { waitUntil: "commit" });
    const badge = page.getByTestId("product-count");
    const viewport = page.getByRole("list", { name: "Product results" });
    await expect(badge).toHaveAttribute("data-catalog-mode", mode);
    await expect(badge).toHaveAttribute("data-search-debounce", "150");
    await page.waitForFunction(() => Number.isFinite(Reflect.get(window, "paginationInitial")));

    async function record(phase: string, timing: { startMs: number; readyMs: number }) {
      // Wait until page prefetches belonging to this phase settle, so their bytes
      // count even when the target row became ready before a neighbor page.
      await expect(page.getByText("Loading...", { exact: true })).toHaveCount(0);
      const resources = await page.evaluate(start =>
        (performance.getEntriesByType("resource") as PerformanceResourceTiming[])
          .filter(entry => entry.startTime >= start && new URL(entry.name).pathname.startsWith("/api/v1/products"))
          .map(entry => entry.toJSON()), timing.startMs);
      const rawRequests = [...requests.values()];
      expect(rawRequests.filter(request => request.finished).every(request => request.source === "api")).toBe(true);
      if (mode === "paged") expect(rawRequests.every(request => new URL(request.url).pathname !== "/api/v1/products")).toBe(true);
      const sum = (field: string) => resources.reduce((total, resource) => total + resource[field], 0);
      output[phase] = {
        ...timing, durationMs: timing.readyMs - timing.startMs,
        apiTransferBytes: sum("transferSize"),
        apiDecodedBytes: sum("decodedBodySize"),
        apiRequests: rawRequests.length,
        api304: rawRequests.filter(request => request.wireStatus === 304).length,
        loadedProducts: Number(await badge.getAttribute("data-loaded-count")),
        resources, requests: rawRequests,
      };
      requests.clear();
    }

    async function top(first: string) {
      await viewport.evaluate(element => { element.scrollTop = 0; });
      await expect(viewport.locator('[data-product-index="0"]').getByRole("heading", { name: first, exact: true })).toBeVisible();
      await expect(page.getByText("Loading...", { exact: true })).toHaveCount(0);
    }

    async function search(phase: string) {
      await observeSearch(page, "1", matches.length, matches[0].name);
      await page.getByRole("textbox", { name: "Search products" }).fill("1");
      await page.waitForFunction(() => Boolean(Reflect.get(window, "paginationSearch")));
      const timing = await page.evaluate(() => Reflect.get(window, "paginationSearch"));
      await record(phase, timing);
    }

    await record("initial", { startMs: 0, readyMs: await page.evaluate(() => Reflect.get(window, "paginationInitial")) });
    expect(Number(await badge.getAttribute("data-loaded-count"))).toBe(50);
    if (scenario === "search") {
      await search("filterCold");
      if (mode === "paged") expect(Number(await badge.getAttribute("data-loaded-count"))).toBe(50);
    }

    const data = scenario === "browse" ? products : matches;
    const target = scenario === "browse" ? 3070 : 1370;
    await record("jumpCold", await jump(page, target, data[target].name, data.length));
    if (mode === "paged") expect(Number(await badge.getAttribute("data-loaded-count"))).toBeLessThan(data.length);
    await top(data[0].name);
    requests.clear();
    await record("jumpWarm", await jump(page, target, data[target].name, data.length));
    expect((output.jumpWarm as { apiRequests: number }).apiRequests).toBe(0);
    if (scenario === "search") {
      await page.getByRole("textbox", { name: "Search products" }).fill("");
      await expect(badge).toHaveText("5000 products");
      await top(products[0].name);
      requests.clear();
      await search("filterWarm");
    }
  } finally {
    await context.close();
  }
}

for (const scenario of ["browse", "search"] as const) {
  test(`measures product pagination ${scenario}`, async ({ browser, baseURL }) => {
    const environment = JSON.parse(process.env["BENCHMARK_ENVIRONMENT"]!);
    const products: FixtureProduct[] = JSON.parse(await readFile("generated/products.json", "utf8"));
    const matches = products.filter(product => [product.name, product.category, product.description]
      .some(value => value.toLowerCase().includes("1")));
    expect(products.length).toBe(5000);
    expect(matches.length).toBe(2084);
    const expected = { total: products.length, filteredTotal: matches.length,
      jumpIndex: scenario === "browse" ? 3070 : 1370,
      target: scenario === "browse" ? products[3070].name : matches[1370].name };
    const repetitions: Array<Record<string, unknown>> = [];
    const output = `${process.env["BENCHMARK_OUTPUT"]}/pagination/${scenario}.json`;
    for (let run = 1; run <= repetitionsPerScenario; run++) {
      const order: Mode[] = run % 2 ? ["full", "paged"] : ["paged", "full"];
      const repetition: Record<string, unknown> = { run, order };
      for (const mode of order) {
        console.log(`Pagination ${scenario} ${run}/${repetitionsPerScenario} ${mode}`);
        const result: Record<string, unknown> = {};
        repetition[mode] = result;
        try {
          await measureMode(browser, baseURL, mode, scenario, products, matches, environment.interactionCpuThrottlingRate, result);
        } catch (error) {
          repetition[mode + "Error"] = String(error);
        }
      }
      repetitions.push(repetition);
      await writeFile(output, JSON.stringify({
        environment, scenario, expected, networkConditions, repetitionsPerScenario, repetitions,
      }, null, 2) + "\n");
    }
    expect(repetitions.filter(run => run.fullError || run.pagedError), "failed attempts retained").toEqual([]);
  });
}

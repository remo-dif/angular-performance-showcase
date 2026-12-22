import { devices, expect, test, type Browser, type Page } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";

const repetitionsPerScenario = 15;
const networkConditions = {
  urlPattern: "",
  latency: 150,
  downloadThroughput: 204800,
  uploadThroughput: 84375,
};

const scenarios = [
  { name: "narrow-search", query: "Product 4999", category: "all", typing: false },
  { name: "broad-search", query: "1", category: "all", typing: false },
  { name: "category", query: "", category: "Books", typing: false },
  { name: "three-keys", query: "cat", category: "all", typing: true },
  { name: "three-keys-selective", query: "499", category: "all", typing: true },
] as const;
type Scenario = (typeof scenarios)[number];
type Mode = "client" | "server" | "immediate" | "debounced";
const debounceBenchmark = Boolean(JSON.parse(process.env["BENCHMARK_ENVIRONMENT"] ?? "{}").productSearchDebounceBenchmark);
const modes: Mode[] = debounceBenchmark ? ["immediate", "debounced"] : ["client", "server"];

interface FixtureProduct {
  id: string;
  name: string;
  description: string;
  category: string;
}

interface ApiRequest {
  url: string;
  status?: number;
  wireStatus?: number;
  source?: string;
  serverTiming?: string;
  receivedBodyBytes: number;
  finished?: boolean;
  failed?: string;
  canceled?: boolean;
}

async function observeAction(page: Page, scenario: Scenario, expected: { count: number; first: string }) {
  await page.evaluate(({ query, category, count, first }) => {
    const target = document.querySelector(category === "all" ? "#search-products" : "#category")!;
    const eventType = category === "all" ? "input" : "change";
    Reflect.set(window, "searchMeasurement", undefined);
    const tasks: { startTime: number; duration: number }[] = [];
    const observer = new PerformanceObserver(list => {
      tasks.push(...list.getEntries().map(({ startTime, duration }) => ({ startTime, duration })));
    });
    observer.observe({ type: "longtask" });
    const inputTimes: number[] = [];
    const recordInput = (event: Event) => inputTimes.push(event.timeStamp);
    target.addEventListener(eventType, recordInput, { capture: true });
    target.addEventListener(eventType, event => {
      const startMs = event.timeStamp;
      const checkFrame = () => {
        const badge = document.querySelector('[data-testid="product-count"]');
        const row = document.querySelector('.product-list-item[aria-posinset="1"]');
        const ready = badge?.textContent?.trim() === count + " products" &&
          badge.getAttribute("data-applied-query") === query &&
          badge.getAttribute("data-applied-category") === category &&
          row?.getAttribute("aria-setsize") === String(count) &&
          row.querySelector(".product-name")?.textContent?.trim() === first;
        if (!ready) {
          requestAnimationFrame(checkFrame);
          return;
        }
        requestAnimationFrame(() => {
          const readyMs = performance.now();
          target.removeEventListener(eventType, recordInput, { capture: true });
          Reflect.set(window, "searchMeasurement", {
            startMs, readyMs,
            read: () => {
              tasks.push(...observer.takeRecords().map(({ startTime, duration }) => ({ startTime, duration })));
              observer.disconnect();
              const longTasks = tasks.filter(task => task.startTime < readyMs && task.startTime + task.duration > startMs);
              const resources = (performance.getEntriesByType("resource") as PerformanceResourceTiming[])
                .filter(resource => resource.startTime >= startMs && resource.responseEnd <= readyMs &&
                  new URL(resource.name).pathname === "/api/v1/products")
                .map(resource => resource.toJSON());
              const sum = (field: string) => resources.reduce((total, resource) => total + resource[field], 0);
              return {
                startMs, readyMs, durationMs: readyMs - startMs,
                lastInputToReadyMs: readyMs - inputTimes.at(-1)!,
                inputTimes,
                apiTransferBytes: sum("transferSize"),
                apiEncodedBytes: sum("encodedBodySize"),
                apiDecodedBytes: sum("decodedBodySize"),
                longTaskCount: longTasks.length,
                blockingMs: longTasks.reduce((total, task) => total + Math.max(0,
                  Math.min(task.startTime + task.duration, readyMs) - Math.max(startMs, task.startTime + 50)), 0),
                longTasks, resources,
              };
            },
          });
        });
      };
      requestAnimationFrame(checkFrame);
    }, { once: true, capture: true });
  }, { query: scenario.query, category: scenario.category, ...expected });
}

async function measureMode(
  browser: Browser, baseURL: string | undefined, mode: Mode, scenario: Scenario,
  expected: { count: number; first: string }, productsCount: number, cpuRate: number,
  result: Record<string, unknown>, run: number,
) {
  const context = await browser.newContext({ ...devices["Desktop Chrome"], baseURL, serviceWorkers: "block" });
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    const requests = new Map<string, ApiRequest>();
    cdp.on("Network.requestWillBeSent", event => {
      const url = new URL(event.request.url);
      if (url.pathname === "/api/v1/products") requests.set(event.requestId, { url: event.request.url, receivedBodyBytes: 0 });
    });
    cdp.on("Network.responseReceived", event => {
      const request = requests.get(event.requestId);
      if (!request) return;
      request.status = event.response.status;
      request.source = Object.entries(event.response.headers).find(([key]) => key.toLowerCase() === "x-data-source")?.[1] as string | undefined;
    });
    cdp.on("Network.responseReceivedExtraInfo", event => {
      const request = requests.get(event.requestId);
      if (!request) return;
      request.wireStatus = event.statusCode;
      request.serverTiming = Object.entries(event.headers).find(([key]) => key.toLowerCase() === "server-timing")?.[1] as string | undefined;
    });
    cdp.on("Network.dataReceived", event => {
      const request = requests.get(event.requestId);
      if (request) request.receivedBodyBytes += event.encodedDataLength;
    });
    cdp.on("Network.loadingFinished", event => {
      const request = requests.get(event.requestId);
      if (request) request.finished = true;
    });
    cdp.on("Network.loadingFailed", event => {
      const request = requests.get(event.requestId);
      if (request) {
        request.failed = event.errorText;
        request.canceled = event.canceled ?? false;
      }
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpuRate });
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: false });
    await cdp.send("Network.emulateNetworkConditionsByRule", { matchedNetworkConditions: [networkConditions] });
    await page.addInitScript(() => performance.setResourceTimingBufferSize(1000));
    const searchMode = mode === "client" ? "client" : "server";
    const debounceMs = mode === "debounced" ? 150 : 0;
    await page.goto(`/products?search-mode=${searchMode}&search-debounce=${debounceMs}&catalog-mode=full`, { waitUntil: "commit" });
    const badge = page.getByTestId("product-count");
    const search = page.getByRole("textbox", { name: "Search products" });
    const category = page.getByRole("combobox", { name: /category/i });
    await expect(badge).toHaveAttribute("data-search-mode", searchMode);
    await expect(badge).toHaveAttribute("data-search-debounce", String(debounceMs));
    await expect(badge).toHaveText(`${productsCount} products`);
    await expect(page.getByRole("button", { name: "Load remaining products" })).toBeEnabled();

    async function action(state: "cold" | "warm") {
      const actionId = `${scenario.name}/${run}/${mode}/${state}`;
      if (debounceBenchmark) await page.setExtraHTTPHeaders({ "X-Search-Benchmark-Action": actionId });
      requests.clear();
      await observeAction(page, scenario, expected);
      if (scenario.category !== "all") await category.selectOption(scenario.category);
      else if (scenario.typing) await search.pressSequentially(scenario.query, { delay: 50 });
      else await search.fill(scenario.query);

      await page.waitForFunction(() => Boolean(Reflect.get(window, "searchMeasurement")), undefined, { timeout: 30000 });
      const samples = await page.evaluate(async () => {
        // The extra frame delivers long-task observations outside the measured interval.
        await new Promise(resolve => setTimeout(resolve, 100));
        return Reflect.get(window, "searchMeasurement").read();
      });

      await expect(badge).toHaveText(`${expected.count} products`);
      await expect(page.getByRole("listitem").first()).toHaveAttribute("aria-setsize", String(expected.count));
      await expect(page.getByRole("heading", { name: expected.first, exact: true })).toBeVisible();
      const rawRequests = [...requests.values()];
      expect(rawRequests.filter(request => request.finished).every(request => request.source === "api")).toBe(true);
      if (mode !== "client") {
        const expectedParams = new URLSearchParams();
        if (scenario.query) expectedParams.set("q", scenario.query.trim().toLowerCase());
        if (scenario.category !== "all") expectedParams.set("category", scenario.category);
        const final = rawRequests.find(request => new URL(request.url).searchParams.toString() === expectedParams.toString());
        expect(final?.finished, "final SQL request completed").toBe(true);
        expect(rawRequests.every(request => new URL(request.url).search.length > 0), "no full catalog download for server search").toBe(true);
      } else {
        expect(rawRequests.every(request => !new URL(request.url).search), "client only requests the full catalog").toBe(true);
      }
      if (mode === "debounced" && samples.inputTimes.every((time: number, index: number, times: number[]) =>
        index === 0 || time - times[index - 1] < debounceMs)) {
        expect(rawRequests.length, "rapid input coalesces into one request").toBe(1);
      }
      if (debounceBenchmark) await page.setExtraHTTPHeaders({});
      return {
        actionId,
        ...samples,
        apiRequests: rawRequests.length,
        apiCanceled: rawRequests.filter(request => request.canceled).length,
        api304: rawRequests.filter(request => request.wireStatus === 304).length,
        apiWireBodyBytes: rawRequests.reduce((total, request) => total + request.receivedBodyBytes, 0),
        requests: rawRequests,
      };
    }

    const cold = await action("cold");
    result.cold = cold;
    if (mode === "client") expect(cold.apiRequests).toBe(1);
    if (scenario.category !== "all") await category.selectOption("all");
    else await search.fill("");
    await expect(badge).toHaveText(`${productsCount} products`);
    await expect(badge).toHaveAttribute("data-applied-query", "");
    await expect(badge).toHaveAttribute("data-applied-category", "all");
    await expect(page.getByRole("heading", { name: "Product 1", exact: true })).toBeVisible();
    const warm = await action("warm");
    result.warm = warm;
    if (mode === "client") expect(warm.apiRequests).toBe(0);

  } finally {
    await context.close();
  }
}

for (const scenario of scenarios) {
  if (debounceBenchmark ? scenario.name === "broad-search" : scenario.name === "three-keys-selective") continue;
  test(`measures product search ${scenario.name}`, async ({ browser, baseURL }) => {
    const environment = JSON.parse(process.env["BENCHMARK_ENVIRONMENT"]!);
    const products: FixtureProduct[] = JSON.parse(await readFile("generated/products.json", "utf8"));
    const matches = products.filter(product =>
      (scenario.category === "all" || product.category === scenario.category) &&
      [product.name, product.category, product.description].some(value =>
        value.toLowerCase().includes(scenario.query.toLowerCase())));
    expect(matches.length).toBeGreaterThan(0);
    const expected = { count: matches.length, first: matches[0].name };
    if (scenario.name === "narrow-search") expect(expected.count).toBe(1);
    if (scenario.name === "category") expect(expected.count).toBe(1000);
    if (scenario.name === "broad-search") expect(expected.count).toBeGreaterThan(2000);
    if (scenario.name === "three-keys") expect(expected.count).toBe(products.length);
    if (scenario.name === "three-keys-selective") expect(expected.count).toBeLessThan(100);
    const repetitions: Array<Record<string, unknown>> = [];
    const output = `${process.env["BENCHMARK_OUTPUT"]}/search/${scenario.name}.json`;
    for (let run = 1; run <= repetitionsPerScenario; run++) {
      const order: Mode[] = run % 2 ? modes : [...modes].reverse();
      const repetition: Record<string, unknown> = { run, order };
      for (const mode of order) {
        console.log(`Search ${scenario.name} ${run}/${repetitionsPerScenario} ${mode}`);
        const result: Record<string, unknown> = {};
        repetition[mode] = result;
        try {
          await measureMode(browser, baseURL, mode, scenario, expected, products.length, environment.interactionCpuThrottlingRate, result, run);
        } catch (error) {
          repetition[mode + "Error"] = String(error);
        }
      }
      repetitions.push(repetition);
      await writeFile(output, JSON.stringify({
        environment, scenario, expected, networkConditions, repetitionsPerScenario, repetitions,
      }, null, 2) + "\n");
    }
    expect(repetitions.filter(run => modes.some(mode => run[mode + "Error"])), "failed attempts retained").toEqual([]);
  });
}

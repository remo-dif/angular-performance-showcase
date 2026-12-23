import { devices, expect, test, type Browser, type Page } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";

const repetitions = 15;
const networkConditions = { urlPattern: "", latency: 150, downloadThroughput: 204800, uploadThroughput: 84375 };
type Mode = "table" | "virtual" | "grid";
const modes: Mode[] = ["table", "virtual", "grid"];
const routes: Record<Mode, string> = { table: "/orders", virtual: "/orders/virtual", grid: "/orders/grid" };
const ordersByRun: Mode[][] = [
  ["table", "virtual", "grid"], ["virtual", "grid", "table"], ["grid", "table", "virtual"],
  ["table", "grid", "virtual"], ["grid", "virtual", "table"], ["virtual", "table", "grid"],
];
interface Order { id: number; product: string; quantity: number; total: number }
interface RequestSample { url: string; status?: number; wireStatus?: number; source?: string }

async function install(page: Page, mode: Mode, first: Order) {
  await page.addInitScript(({ mode, first }) => {
    performance.setResourceTimingBufferSize(1000);
    const tasks: { startTime: number; duration: number }[] = [];
    const observer = new PerformanceObserver(list => {
      tasks.push(...list.getEntries().map(({ startTime, duration }) => ({ startTime, duration })));
    });
    observer.observe({ type: "longtask" });
    const check = (order: Order, startMs: number, requireVisible = false) => {
      const row = mode === "table"
        ? document.querySelector("app-orders tbody tr")
        : mode === "virtual"
          ? document.querySelector(`.order-row[data-order-id="${order.id}"]`)
          : document.querySelector(`.ag-row[row-index="${order.id - 1}"]`);
      const cells = mode !== "grid"
        ? [...(row?.querySelectorAll("[role=cell]") ?? [])].map(cell => [...cell.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join("").trim())
        : ["id", "product", "quantity", "total"].map(key => row?.querySelector(`[col-id="${key}"]`)?.textContent?.trim());
      const expected = [String(order.id), order.product, String(order.quantity), String(order.total)];
      const bounds = row?.getBoundingClientRect();
      let visible = true;
      if (requireVisible) {
        const viewport = document.querySelector(mode === "virtual" ? ".orders-viewport" : ".ag-grid-viewport");
        const clip = viewport?.getBoundingClientRect();
        visible = Boolean(bounds && clip && bounds.top < clip.bottom && bounds.bottom > clip.top);
      }
      const ready = visible && cells.length === 4 && cells.every((value, index) => value === expected[index]) &&
        Boolean(bounds?.height) &&
        [...document.querySelectorAll("app-orders p, app-orders-virtual p, app-orders-grid p")].some(element => element.textContent?.trim() === "20000 orders");
      if (ready) {
        requestAnimationFrame(() => {
          const readyMs = performance.now();
          Reflect.set(window, "ordersReady", {
            startMs, readyMs,
            domElements: document.querySelectorAll("*").length,
            renderedRows: document.querySelectorAll(mode === "table" ? "app-orders tbody tr" : mode === "virtual" ? "app-orders-virtual .order-row" : ".ag-row").length,
          });
        });
      } else requestAnimationFrame(() => check(order, startMs, requireVisible));
    };
    Reflect.set(window, "observeOrder", check);
    Reflect.set(window, "readOrderSample", () => {
      tasks.push(...observer.takeRecords().map(({ startTime, duration }) => ({ startTime, duration })));
      const timing = Reflect.get(window, "ordersReady");
      const resources = [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")]
        .filter(entry => entry.startTime >= timing.startMs && (entry as PerformanceResourceTiming).responseEnd <= timing.readyMs)
        .map(entry => entry.toJSON());
      const api = resources.filter(resource => new URL(resource.name).pathname === "/api/v1/orders");
      const jsCss = resources.filter(resource => /\.(js|css)$/.test(new URL(resource.name).pathname));
      const sum = (entries: typeof resources, field: string) => entries.reduce((total, entry) => total + entry[field], 0);
      const longTasks = tasks.filter(task => task.startTime < timing.readyMs && task.startTime + task.duration > timing.startMs);
      return {
        ...timing, durationMs: timing.readyMs - timing.startMs,
        transferBytes: sum(resources, "transferSize"),
        apiTransferBytes: sum(api, "transferSize"),
        jsCssTransferBytes: sum(jsCss, "transferSize"),
        jsCssDecodedBytes: sum(jsCss, "decodedBodySize"),
        longTaskCount: longTasks.length,
        blockingMs: longTasks.reduce((total, task) => total + Math.max(0,
          Math.min(task.startTime + task.duration, timing.readyMs) - Math.max(timing.startMs, task.startTime + 50)), 0),
        longTasks, resources,
      };
    });
    requestAnimationFrame(() => check(first, 0));
  }, { mode, first });
}

async function measure(browser: Browser, baseURL: string | undefined, mode: Mode, orders: Order[], cpuRate: number, output: Record<string, unknown>) {
  const context = await browser.newContext({ ...devices["Desktop Chrome"], baseURL, serviceWorkers: "block" });
  try {
    for (const state of ["cold", "warm"] as const) {
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      const requests = new Map<string, RequestSample>();
      cdp.on("Network.requestWillBeSent", event => {
        if (new URL(event.request.url).pathname === "/api/v1/orders") requests.set(event.requestId, { url: event.request.url });
      });
      cdp.on("Network.responseReceived", event => {
        const sample = requests.get(event.requestId);
        if (!sample) return;
        sample.status = event.response.status;
        sample.source = Object.entries(event.response.headers).find(([key]) => key.toLowerCase() === "x-data-source")?.[1] as string | undefined;
      });
      cdp.on("Network.responseReceivedExtraInfo", event => {
        const sample = requests.get(event.requestId);
        if (sample) sample.wireStatus = event.statusCode;
      });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpuRate });
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: false });
      await cdp.send("Network.emulateNetworkConditionsByRule", { matchedNetworkConditions: [networkConditions] });
      await install(page, mode, orders[0]);
      const result: Record<string, unknown> = {};
      output[state] = result;
      await page.goto(routes[mode], { waitUntil: "commit" });

      async function record(phase: string) {
        await page.waitForFunction(() => Boolean(Reflect.get(window, "ordersReady")), undefined, { timeout: 30000 });
        const sample = await page.evaluate(async () => {
          await new Promise(resolve => setTimeout(resolve, 100));
          return Reflect.get(window, "readOrderSample")();
        });
        const api = [...requests.values()];
        expect(api.every(request => request.source === "api")).toBe(true);
        expect(api).toHaveLength(phase === "previous" || phase === "scrollLast" ? 0 : 1);
        result[phase] = { ...sample, apiRequests: api.length, api304: api.filter(request => request.wireStatus === 304).length, requests: api };
        requests.clear();
      }

      async function navigate(label: "Next" | "Previous", order: Order, expectedPage: number, phase: string) {
        const button = page.getByRole("navigation", { name: "Orders pagination" }).getByRole("button", { name: label });
        await button.evaluate((element, expected) => {
          Reflect.set(window, "ordersReady", undefined);
          element.addEventListener("pointerdown", event => {
            const startMs = event.timeStamp;
            requestAnimationFrame(() => Reflect.get(window, "observeOrder")(expected, startMs));
          }, { once: true, capture: true });
        }, order);
        await button.click();
        await record(phase);
        await expect(page.getByText(`Page ${expectedPage} of 400`, { exact: true })).toBeVisible();
      }

      await record("initial");
      await navigate("Next", orders[50], 2, "next");
      await navigate("Previous", orders[0], 1, "previous");
      if (mode !== "table") {
        const viewport = page.locator(mode === "virtual" ? ".orders-viewport" : ".ag-grid-viewport");
        await viewport.evaluate((element, expected) => {
          Reflect.set(window, "ordersReady", undefined);
          const startMs = performance.now();
          element.scrollTop = element.scrollHeight;
          requestAnimationFrame(() => Reflect.get(window, "observeOrder")(expected, startMs, true));
        }, orders[49]);
        await record("scrollLast");
      }
      await page.close();
    }
  } finally {
    await context.close();
  }
}

test("measures Orders table, CDK and AG Grid", async ({ browser, baseURL }) => {
  const environment = JSON.parse(process.env["BENCHMARK_ENVIRONMENT"]!);
  const orders: Order[] = JSON.parse(await readFile("generated/orders.json", "utf8"));
  expect(orders.length).toBe(20000);
  const samples: Record<string, unknown>[] = [];
  const output = `${process.env["BENCHMARK_OUTPUT"]}/orders-grid/comparison.json`;
  for (let run = 1; run <= repetitions; run++) {
    const order = ordersByRun[(run - 1) % ordersByRun.length];
    const sample: Record<string, unknown> = { run, order };
    for (const mode of order) {
      console.log(`Orders grid ${run}/${repetitions} ${mode}`);
      const result: Record<string, unknown> = {};
      sample[mode] = result;
      try {
        await measure(browser, baseURL, mode, orders, environment.interactionCpuThrottlingRate, result);
      } catch (error) {
        sample[mode + "Error"] = String(error);
      }
    }
    samples.push(sample);
    await writeFile(output, JSON.stringify({
      environment, networkConditions, modes, scrollModes: ["virtual", "grid"], repetitionsPerScenario: repetitions, orders: orders.length, repetitions: samples,
    }, null, 2) + "\n");
  }
  expect(samples.filter(s => modes.some(mode => s[mode + "Error"])), "failed attempts retained").toEqual([]);
});

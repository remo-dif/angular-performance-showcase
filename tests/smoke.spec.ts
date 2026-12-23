import { expect, type Locator, type Page, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { expectedChartPoints } from "./analytics-fixture";

const productCategories = [
  "electronics",
  "clothing",
  "home",
  "sports",
  "books",
];

async function loadRemainingProducts(page: Page) {
  const load = page.getByRole("button", { name: "Load remaining products" });
  await load.click();
  await expect(load).toHaveCount(0);
}

async function openApp(page: Page): Promise<string[]> {
  const consoleErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  page.on("pageerror", (error) => {
    consoleErrors.push(error.message);
  });

  await page.goto("/");
  return consoleErrors;
}

async function visibleProductImages(page: Page) {
  return page.locator(".product-list-item[data-product-index]").evaluateAll(async (items) => {
    const viewport = document.querySelector("cdk-virtual-scroll-viewport")!;
    const viewportRect = viewport.getBoundingClientRect();
    const visibleItems = items.filter((item) => {
      const rect = item.getBoundingClientRect();
      return rect.bottom > viewportRect.top && rect.top < viewportRect.bottom;
    });

    return Promise.all(
      visibleItems.map(async (item) => {
        const match = item
          .querySelector(".product-name")!
          .textContent!.match(/Product (\d+)/)!;
        const image = item.querySelector("img")!;
        await image.decode();
        return {
          productNumber: Number(match[1]),
          currentSrc: image.currentSrc,
          naturalWidth: image.naturalWidth,
        };
      }),
    );
  });
}

async function findDisabledRenderedBoundary(
  viewport: Locator,
  stocks: number[],
  boundary: "start" | "end",
): Promise<number> {
  return viewport.evaluate(
    async (element: HTMLElement, target) => {
      const itemSize = Number.parseFloat(
        getComputedStyle(
          element.querySelector<HTMLElement>("[data-product-index]")!,
        ).getPropertyValue("--product-item-size"),
      );
      for (let scrollIndex = 0; scrollIndex < 250; scrollIndex++) {
        element.scrollTop = scrollIndex * itemSize;
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
        const items = [
          ...element.querySelectorAll<HTMLElement>("[data-product-index]"),
        ];
        const item = target.boundary === "start" ? items[0] : items.at(-1);
        const index = Number(item?.dataset["productIndex"]);
        if (
          target.stocks[index] === 0 &&
          target.stocks[index - 1] > 0 &&
          target.stocks[index + 1] > 0
        ) {
          return index;
        }
      }
      return -1;
    },
    { stocks, boundary },
  );
}

test("loads the dashboard and feature routes", async ({ page }) => {
  const consoleErrors = await openApp(page);

  await expect(
    page.getByRole("heading", { name: /welcome to performance dashboard/i }),
  ).toBeVisible();
  await expect(page.getByText("5,000", { exact: true })).toBeVisible();
  await expect(page.getByText("20,000", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Top product categories" }),
  ).toContainText("Books");
  await expect(page.getByText("$30,007,715", { exact: true })).toBeVisible();
  await expect(page.getByText("$1,500.39", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: /products/i }).click();
  await expect(
    page.getByRole("heading", { name: /product catalog/i }),
  ).toBeVisible();
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");
  const viewport = page.getByRole("list", { name: "Product results" });
  await expect(viewport).toHaveAttribute("tabindex", "0");
  const firstProduct = viewport.getByRole("listitem").first();
  await expect(firstProduct).toHaveAttribute("aria-posinset", "1");
  await expect(firstProduct).toHaveAttribute("aria-setsize", "5000");
  expect(await page.locator(".product-card").count()).toBeLessThan(50);
  const firstProductImage = page.locator(".product-card img").first();
  await expect(firstProductImage).toHaveAttribute("fetchpriority", "high");
  await expect(firstProductImage).toHaveAttribute("width", "120");
  await expect(firstProductImage).toHaveAttribute("height", "120");
  await expect(
    page.locator(".product-card picture source").first(),
  ).toHaveAttribute("type", "image/webp");
  await expect(firstProductImage).toHaveAttribute(
    "srcset",
    /electronics-120\.jpg 1x, fixtures\/electronics-240\.jpg 2x/,
  );
  await expect(page.locator(".product-card img").nth(3)).toHaveAttribute(
    "loading",
    "lazy",
  );
  await expect
    .poll(async () => visibleProductImages(page))
    .toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          productNumber: 1,
          currentSrc: expect.stringMatching(
            /fixtures\/electronics-(120|240)\.webp$/,
          ),
          naturalWidth: expect.any(Number),
        }),
      ]),
    );

  await viewport.focus();
  await page.keyboard.press("Tab");
  await expect(
    page.locator(".product-card").first().getByRole("button"),
  ).toBeFocused();
  const initialLastIndex = await viewport
    .locator("[data-product-index]")
    .last()
    .getAttribute("data-product-index");
  const focusedIndex = () => page.evaluate(() => {
    const row = document.activeElement?.closest<HTMLElement>("[data-product-index]");
    return Number(row?.dataset["productIndex"] ?? -1);
  });
  let focused = await focusedIndex();
  while (focused <= Number(initialLastIndex)) {
    await page.keyboard.press("Tab");
    await expect.poll(focusedIndex).toBeGreaterThan(focused);
    focused = await focusedIndex();
  }

  await viewport.evaluate((element: HTMLElement) => {
    element.scrollTop = 176 * 100;
  });
  await expect
    .poll(() =>
      viewport
        .locator("[data-product-index]")
        .first()
        .getAttribute("data-product-index")
        .then(Number),
    )
    .toBeGreaterThan(50);
  const firstVisibleIndex = Number(
    await viewport
      .locator("[data-product-index]")
      .first()
      .getAttribute("data-product-index"),
  );
  await viewport.locator(".product-card button").first().focus();
  await page.keyboard.press("Shift+Tab");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const focusedItem = document.activeElement?.closest<HTMLElement>(
          "[data-product-index]",
        );
        return Number(focusedItem?.dataset["productIndex"] ?? -1);
      }),
    )
    .toBe(firstVisibleIndex - 1);

  await viewport.focus();
  await page.keyboard.press("PageDown");
  await expect
    .poll(() => viewport.evaluate((element) => element.scrollTop))
    .toBeGreaterThan(0);
  await expect
    .poll(async () => {
      const images = await visibleProductImages(page);
      return (
        images.length > 0 &&
        images.every(
          ({ productNumber, currentSrc, naturalWidth }) =>
            currentSrc.includes(
              `/fixtures/${productCategories[(productNumber - 1) % productCategories.length]}-`,
            ) &&
            /-(120|240)\.webp$/.test(currentSrc) &&
            naturalWidth > 0,
        )
      );
    })
    .toBe(true);

  await page.getByRole("link", { name: /analytics/i }).click();
  await expect(
    page.getByRole("heading", { name: /analytics dashboard/i }),
  ).toBeVisible();
  await expect(page.getByTestId("order-chart")).toHaveAttribute(
    "points",
    await expectedChartPoints(),
  );

  await page.getByRole("link", { name: /orders/i }).click();
  await expect(
    page.getByRole("heading", { name: /orders management/i }),
  ).toBeVisible();
  await expect(page.getByText("20000 orders", { exact: true })).toBeVisible();

  await expect(
    page.getByRole("link", { name: "Settings", exact: true }),
  ).toHaveCount(0);

  expect(consoleErrors).toEqual([]);
});

test("loads the Analytics chart using only the required order totals", async ({ page }) => {
  const apiRequests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/api/v1/")) apiRequests.push(path);
  });
  let release!: () => void;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/api/v1/analytics/order-totals", async (route) => {
    await held;
    await route.continue();
  });
  try {
    await page.goto("/analytics", { waitUntil: "domcontentloaded" });
    await expect(page.getByText("Loading order totals...")).toBeVisible();
    await expect(page.getByTestId("order-chart")).toHaveCount(0);
    release();
    await expect(page.getByTestId("order-chart")).toHaveAttribute(
      "points",
      await expectedChartPoints(),
    );
    expect(apiRequests.filter((path) => path === "/api/v1/analytics/order-totals")).toHaveLength(1);
    expect(apiRequests).not.toContain("/api/v1/orders");
  } finally {
    release();
  }
});

test("shows the Analytics error when the totals request fails", async ({ page }) => {
  await page.route("**/api/v1/analytics/order-totals", (route) =>
    route.fulfill({ status: 503 }),
  );
  await page.goto("/analytics");
  await expect(page.getByRole("alert")).toHaveText("Could not load order totals.");
  await expect(page.getByTestId("order-chart")).toHaveCount(0);
  await expect(page.getByText("Loading order totals...")).toHaveCount(0);
});

test("shows loading during a dashboard retry and recovers after failure", async ({
  page,
}) => {
  let releaseRetry!: () => void;
  const held = new Promise<void>((resolve) => {
    releaseRetry = resolve;
  });
  let requests = 0;
  await page.route("**/api/v1/dashboard/summary", async (route) => {
    requests++;
    if (requests === 2) await held;
    if (requests < 3) await route.fulfill({ status: 503 });
    else await route.continue();
  });
  try {
    await page.goto("/dashboard");
    const alert = page.getByRole("alert");
    const retry = page.getByRole("button", { name: "Retry" });
    await expect(alert).toHaveText("Could not load the dashboard summary.");
    await retry.click();
    await expect(
      page.getByText("Loading dashboard summary...", { exact: true }),
    ).toBeVisible();
    await expect(alert).toHaveCount(0);
    await expect(retry).toHaveCount(0);
    releaseRetry();
    await expect(alert).toHaveText("Could not load the dashboard summary.");
    await retry.click();
    await expect(page.getByText("20,000", { exact: true })).toBeVisible();
    await expect(alert).toHaveCount(0);
    expect(requests).toBe(3);
  } finally {
    releaseRetry();
  }
});

test("shows a navigation status while a lazy route is pending", async ({
  page,
}) => {
  await page.goto("/dashboard");
  await expect(page.getByText("20,000", { exact: true })).toBeVisible();
  const heading = page.getByRole("heading", {
    name: /welcome to performance dashboard/i,
  });
  const position = await heading.boundingBox();
  let releaseScript!: () => void;
  const held = new Promise<void>((resolve) => {
    releaseScript = resolve;
  });
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() === "script") await held;
    await route.continue();
  });
  try {
    await page.getByRole("link", { name: "Analytics" }).click();
    const status = page
      .getByRole("status")
      .filter({ hasText: "Opening page..." });
    await expect(status).toBeVisible();
    expect(await heading.boundingBox()).toEqual(position);
  } finally {
    releaseScript();
  }
  await expect(
    page.getByRole("heading", { name: "Analytics Dashboard" }),
  ).toBeVisible();
  await expect(page.getByText("Opening page...", { exact: true })).toHaveCount(
    0,
  );
});

test("focuses the destination heading after keyboard navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/dashboard");
  const dashboard = page.getByRole("heading", {
    name: /welcome to performance dashboard/i,
  });
  await expect(dashboard).toBeVisible();
  await expect(dashboard).not.toBeFocused();
  await page.getByRole("link", { name: "Analytics" }).press("Enter");
  const analytics = page.getByRole("heading", { name: "Analytics Dashboard" });
  await expect(analytics).toBeFocused();
  await expect(page).toHaveTitle("Analytics | Performance Showcase");
  await page.goBack();
  await expect(dashboard).toBeVisible();
  await page.goForward();
  await expect(analytics).toBeVisible();
});

test("collapses and expands the desktop sidebar with mouse and keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/dashboard");

  const sidebar = page.locator("#sidebar");
  const collapse = page.getByRole("button", { name: "Collapse sidebar" });
  const expand = page.getByRole("button", { name: "Expand sidebar" });
  await expect(collapse).toHaveAttribute("aria-expanded", "true");
  await expect(collapse).toHaveAttribute("aria-controls", "sidebar");
  await expect(sidebar).toHaveCSS("width", "280px");

  await collapse.click();
  await expect(expand).toHaveAttribute("aria-expanded", "false");
  await expect(expand).toBeFocused();
  await expect(sidebar).toHaveCSS("width", "80px");
  await expect(sidebar.getByRole("link", { name: "Orders" })).toBeVisible();

  await page.keyboard.press("Space");
  await expect(collapse).toHaveAttribute("aria-expanded", "true");
  await expect(collapse).toBeFocused();
  await expect(sidebar).toHaveCSS("width", "280px");

  await page.setViewportSize({ width: 768, height: 900 });
  await expect(collapse).toHaveCount(0);
  await expect(sidebar.getByRole("link", { name: "Orders" })).toBeVisible();
});

test("shows an empty state for a successful empty Orders response", async ({
  page,
}) => {
  await page.route("**/api/v1/orders?page=1", (route) =>
    route.fulfill({ json: { total: 0, pageCount: 0, orders: [] } }),
  );
  await page.goto("/orders");
  await expect(
    page.getByText("No orders to display.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("0 orders", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("table", { name: "Orders", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("navigation", { name: "Orders pagination" }),
  ).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("loads and caches full Orders pages in the default mobile table", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const orderRequests: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/api/v1/orders") orderRequests.push(url.pathname + url.search);
  });

  await page.goto("/orders");
  const table = page.getByRole("table", { name: "Orders", exact: true });
  const rows = table.locator("tbody tr");
  const pagination = page.getByRole("navigation", {
    name: "Orders pagination",
  });
  const previous = pagination.getByRole("button", { name: "Previous" });
  const next = pagination.getByRole("button", { name: "Next" });
  await expect(rows).toHaveCount(50);
  await expect(page.locator(".orders-viewport, ag-grid-angular")).toHaveCount(0);
  await expect(
    rows.first().getByRole("cell", { name: "1", exact: true }),
  ).toBeVisible();
  await expect(rows.first().getByRole("cell")).toHaveCount(4);
  await expect(
    table.getByRole("columnheader", { name: "Total (USD)" }),
  ).toBeAttached();
  await expect(
    rows.first().getByText("Total (USD)", { exact: true }),
  ).toBeVisible();
  await expect(rows.first()).toBeInViewport();
  const tableBounds = (await table.boundingBox())!;
  expect((await pagination.boundingBox())?.y).toBeGreaterThan(
    tableBounds.y + tableBounds.height,
  );
  expect((await next.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await expect(previous).toBeDisabled();
  expect(orderRequests).toEqual(["/api/v1/orders?page=1"]);

  await next.click();
  await expect(next).toBeFocused();
  await expect(page.getByText("Page 2 of 400", { exact: true })).toBeVisible();
  await expect(
    rows.first().getByRole("cell", { name: "51", exact: true }),
  ).toBeVisible();
  await expect(rows).toHaveCount(50);
  expect(orderRequests).toEqual([
    "/api/v1/orders?page=1",
    "/api/v1/orders?page=2",
  ]);

  await previous.click();
  await expect(
    rows.first().getByRole("cell", { name: "1", exact: true }),
  ).toBeVisible();
  await expect(previous).toBeDisabled();
  expect(orderRequests).toEqual([
    "/api/v1/orders?page=1",
    "/api/v1/orders?page=2",
  ]);
  await next.click();
  await expect(rows.first().getByRole("cell", { name: "51", exact: true })).toBeVisible();
  await expect(next).toBeFocused();
  expect(orderRequests).toEqual([
    "/api/v1/orders?page=1",
    "/api/v1/orders?page=2",
  ]);

  await page.addStyleTag({ content: "html { font-size: 200%; }" });
  const widths = await rows
    .first()
    .evaluate((row) => [row.clientWidth, row.scrollWidth]);
  expect(widths[1]).toBe(widths[0]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test("virtual Orders view recycles cached page rows on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const orderRequests: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/api/v1/orders") orderRequests.push(url.pathname + url.search);
  });

  await page.goto("/orders/virtual");
  const table = page.getByRole("table", { name: "Orders", exact: true });
  const viewport = table.locator(".orders-viewport");
  const rows = viewport.getByRole("row");
  const pagination = page.getByRole("navigation", {
    name: "Orders pagination",
  });
  const previous = pagination.getByRole("button", { name: "Previous" });
  const next = pagination.getByRole("button", { name: "Next" });
  await expect.poll(() => rows.count()).toBeLessThan(50);
  await expect(
    rows.first().getByRole("cell", { name: "1", exact: true }),
  ).toBeVisible();
  await expect(rows.first().getByRole("cell")).toHaveCount(4);
  await expect(
    table.getByRole("columnheader", { name: "Total (USD)" }),
  ).toBeAttached();
  await expect(
    rows.first().getByText("Total (USD)", { exact: true }),
  ).toBeVisible();
  await expect(rows.first()).toBeInViewport();
  const tableBounds = (await table.boundingBox())!;
  expect((await pagination.boundingBox())?.y).toBeGreaterThan(
    tableBounds.y + tableBounds.height,
  );
  expect((await next.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await expect(previous).toBeDisabled();
  expect(orderRequests).toEqual(["/api/v1/orders?page=1"]);

  await viewport.focus();
  await viewport.press("End");
  const last = viewport.locator('[data-order-id="50"]');
  await expect(last).toBeInViewport();
  await expect(last).toHaveAttribute("aria-rowindex", "51");
  await expect(table).toHaveAttribute("aria-rowcount", "51");
  await expect.poll(() => rows.count()).toBeLessThan(50);
  expect(orderRequests).toEqual(["/api/v1/orders?page=1"]);

  await next.click();
  await expect(next).toBeFocused();
  await expect(page.getByText("Page 2 of 400", { exact: true })).toBeVisible();
  await expect(
    rows.first().getByRole("cell", { name: "51", exact: true }),
  ).toBeVisible();
  await expect.poll(() => rows.count()).toBeLessThan(50);
  expect(orderRequests).toEqual([
    "/api/v1/orders?page=1",
    "/api/v1/orders?page=2",
  ]);

  await viewport.focus();
  await viewport.press("End");
  await expect(viewport.locator('[data-order-id="100"]')).toBeInViewport();
  await previous.click();
  await expect(
    rows.first().getByRole("cell", { name: "1", exact: true }),
  ).toBeVisible();
  await expect(previous).toBeDisabled();
  expect(orderRequests).toEqual([
    "/api/v1/orders?page=1",
    "/api/v1/orders?page=2",
  ]);
  await next.click();
  await expect(rows.first().getByRole("cell", { name: "51", exact: true })).toBeVisible();
  await expect(next).toBeFocused();
  expect(orderRequests).toEqual([
    "/api/v1/orders?page=1",
    "/api/v1/orders?page=2",
  ]);

  await page.addStyleTag({ content: "html { font-size: 200%; }" });
  await expect(rows.first()).toHaveCSS("height", "320px");
  const widths = await rows
    .first()
    .evaluate((row) => [row.clientWidth, row.scrollWidth]);
  expect(widths[1]).toBe(widths[0]);
  expect(await rows.first().evaluate(row => [...row.querySelectorAll<HTMLElement>("[role=cell]")].every(cell => cell.getBoundingClientRect().bottom <= row.getBoundingClientRect().bottom))).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test("AG Grid loads server blocks, virtualizes rows and reuses the previous block", async ({ page }) => {
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.pathname === "/api/v1/orders") requests.push(url.search);
  });
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/orders");
  await expect(page.getByText("20000 orders", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "AG Grid view" }).click();
  const grid = page.getByRole("grid", { name: "Orders", exact: true });
  const first = grid.locator('.ag-row[row-index="0"] [col-id="id"]');
  await expect(first).toHaveText("1");
  await expect(page.getByText("20000 orders", { exact: true })).toBeVisible();
  expect(await grid.locator(".ag-row").count()).toBeLessThan(50);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  const pagination = page.getByRole("navigation", { name: "Orders pagination" });
  await expect(pagination.getByRole("button", { name: "Previous" })).toBeDisabled();
  await pagination.getByRole("button", { name: "Next" }).click();
  await expect(grid.locator('.ag-row[row-index="50"] [col-id="id"]')).toHaveText("51");
  await expect(page.getByText("Page 2 of 400")).toBeVisible();
  await expect(pagination.getByRole("button", { name: "Next" })).toBeFocused();
  await pagination.getByRole("button", { name: "Previous" }).click();
  await expect(first).toHaveText("1");
  // The initial table and newly mounted grid each request the first page.
  expect(requests).toEqual(["?page=1", "?page=1", "?page=2"]);
  expect(errors).toEqual([]);
});

test("scrolls to the last order in both desktop views without another request", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const requests: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.pathname === "/api/v1/orders") requests.push(url.search);
  });
  await page.goto("/orders/virtual");
  const table = page.getByRole("table", { name: "Orders", exact: true });
  const viewport = table.locator(".orders-viewport");
  await expect(viewport.locator('[data-order-id="1"]')).toBeInViewport();
  await expect(viewport.getByRole("row").first()).toHaveCSS("height", "52px");
  const aligned = await table.evaluate(element => {
    const headers = [...element.querySelectorAll('[role="columnheader"]')];
    const cells = [...element.querySelectorAll('.order-row:first-child [role="cell"]')];
    return headers.length === 4 && cells.length === 4 && headers.every((header, index) => {
      const a = header.getBoundingClientRect();
      const b = cells[index].getBoundingClientRect();
      return Math.abs(a.left - b.left) < 1 && Math.abs(a.width - b.width) < 1;
    });
  });
  expect(aligned).toBe(true);
  await viewport.evaluate(element => { element.scrollTop = element.scrollHeight; });
  await expect(viewport.locator('[data-order-id="50"]')).toBeInViewport();
  expect(await viewport.getByRole("row").count()).toBeLessThan(50);
  expect(requests).toEqual(["?page=1"]);

  await page.getByRole("link", { name: "AG Grid view" }).click();
  const grid = page.getByRole("grid", { name: "Orders", exact: true });
  await expect(grid.locator('.ag-row[row-index="0"]')).toBeInViewport();
  const gridViewport = page.locator(".ag-grid-viewport");
  await gridViewport.evaluate(element => { element.scrollTop = element.scrollHeight; });
  await expect(grid.locator('.ag-row[row-index="49"]')).toBeInViewport();
  expect(requests).toEqual(["?page=1", "?page=1"]);
});

test("switches between all three Orders views and identifies the active view", async ({ page }) => {
  await page.goto("/orders");
  const navigation = page.getByRole("navigation", { name: "Orders view" });
  const tableLink = navigation.getByRole("link", { name: "Table view", exact: true });
  const virtualLink = navigation.getByRole("link", { name: "CDK virtual view" });
  const gridLink = navigation.getByRole("link", { name: "AG Grid view" });
  const table = page.getByRole("table", { name: "Orders", exact: true });
  await expect(table.locator("tbody tr")).toHaveCount(50);
  await expect(tableLink).toHaveAttribute("aria-current", "page");
  await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);

  await virtualLink.click();
  await expect(page).toHaveURL(/\/orders\/virtual$/);
  await expect(table.locator('.order-row[data-order-id="1"]')).toBeVisible();
  expect(await table.locator(".order-row").count()).toBeLessThan(50);
  await expect(virtualLink).toHaveAttribute("aria-current", "page");
  await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);

  await gridLink.click();
  await expect(page).toHaveURL(/\/orders\/grid$/);
  await expect(page.getByRole("grid", { name: "Orders", exact: true }).locator('.ag-row[row-index="0"]')).toBeVisible();
  await expect(gridLink).toHaveAttribute("aria-current", "page");
  await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);

  await tableLink.click();
  await expect(page).toHaveURL(/\/orders$/);
  await expect(table.locator("tbody tr")).toHaveCount(50);
  await expect(page.locator(".orders-viewport, ag-grid-angular")).toHaveCount(0);
  await expect(tableLink).toHaveAttribute("aria-current", "page");
  await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);
});

test("AG Grid handles failed and empty server responses", async ({ page }) => {
  let attempts = 0;
  await page.route("**/api/v1/orders?page=1", route => {
    attempts++;
    return attempts === 1 ? route.fulfill({ status: 503 }) : route.continue();
  });
  await page.goto("/orders/grid");
  await expect(page.getByRole("alert")).toHaveText("Could not load orders.");
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByText("20000 orders", { exact: true })).toBeVisible();
  await expect(page.getByRole("grid").locator('.ag-row[row-index="0"] [col-id="id"]')).toHaveText("1");
  expect(attempts).toBe(2);

  await page.unroute("**/api/v1/orders?page=1");
  await page.route("**/api/v1/orders?page=1", route => route.fulfill({ json: { total: 0, pageCount: 0, orders: [] } }));
  await page.reload();
  await expect(page.getByText("No orders to display.")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Orders pagination" })).toHaveCount(0);
});

test("opens a lightweight catalog on mobile and searches beyond the preview", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const requests: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname.startsWith("/api/v1/products")) requests.push(url.pathname + url.search);
  });
  await page.goto("/products");
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");
  await expect(page.getByTestId("product-count")).toHaveAttribute("data-loaded-count", "50");
  await expect(page.getByRole("button", { name: "Load remaining products" })).toHaveCount(0);
  expect(requests).toEqual(["/api/v1/products/preview"]);

  await page
    .getByRole("textbox", { name: "Search products" })
    .fill("Product 4999");
  await expect(
    page.getByRole("heading", { name: "Product 4999", exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("product-count")).toHaveText("1 products");
  expect(requests).toEqual([
    "/api/v1/products/preview",
    "/api/v1/products/pages?q=product+4999&page=1",
  ]);
});

test("loads the full catalog in the comparison mode when scrolling nears the preview end", async ({
  page,
}) => {
  await page.goto("/products?catalog-mode=full");
  const viewport = page.getByRole("list", { name: "Product results" });
  const load = page.getByRole("button", { name: "Load remaining products" });
  await expect(load).toBeEnabled();
  const response = page.waitForResponse("**/api/v1/products");
  await viewport.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  expect((await response).ok()).toBe(true);
  await expect(load).toHaveCount(0);
  await viewport.evaluate((element) => {
    element.scrollTop = 176 * 100;
  });
  await expect
    .poll(() =>
      viewport
        .getByRole("listitem")
        .first()
        .getAttribute("aria-posinset")
        .then(Number),
    )
    .toBeGreaterThan(50);
});

test("loads only the requested distant product pages and reuses them on return", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.pathname.startsWith("/api/v1/products")) requests.push(url.pathname + url.search);
  });
  await page.goto("/products");
  const count = page.getByTestId("product-count");
  const viewport = page.getByRole("list", { name: "Product results" });
  await expect(count).toHaveAttribute("data-catalog-mode", "paged");
  await expect(count).toHaveAttribute("data-loaded-count", "50");
  const jump = async (index: number) => {
    await viewport.evaluate((element, row) => { element.scrollTop = row * 176; }, index);
    const target = viewport.locator(`[data-product-index="${index}"]`);
    await expect(target.getByRole("heading", { name: `Product ${index + 1}`, exact: true })).toBeVisible();
    await expect(target).toHaveAttribute("aria-posinset", String(index + 1));
    await expect(target).toHaveAttribute("aria-setsize", "5000");
    await expect(page.getByText("Loading...", { exact: true })).toHaveCount(0);
  };
  await jump(3070);
  expect(requests).toContain("/api/v1/products/pages?page=62");
  expect(requests).not.toContain("/api/v1/products");
  expect(await count.getAttribute("data-loaded-count")).toBe("100");
  await jump(0);
  const numberOfRequests = requests.length;
  await jump(3070);
  expect(requests).toHaveLength(numberOfRequests);

  await page.getByRole("combobox", { name: /category/i }).selectOption("Books");
  await expect(count).toHaveText("1000 products");
  await expect(count).toHaveAttribute("data-loaded-count", "50");
  await viewport.evaluate(element => { element.scrollTop = element.scrollHeight; });
  const last = viewport.locator('[data-product-index="999"]');
  await expect(last.getByRole("heading", { name: "Product 5000", exact: true })).toBeVisible();
  await expect(last).toHaveAttribute("aria-setsize", "1000");
  expect(requests).toContain("/api/v1/products/pages?category=Books&page=20");
});

test("retries a failed distant page without downloading the full catalog", async ({ page }) => {
  let attempts = 0;
  await page.route(url => url.pathname === "/api/v1/products/pages" && url.searchParams.get("page") === "62", route => {
    attempts++;
    return attempts === 1 ? route.fulfill({ status: 503 }) : route.continue();
  });
  await page.goto("/products");
  const viewport = page.getByRole("list", { name: "Product results" });
  await expect(page.getByTestId("product-count")).toHaveAttribute("data-loaded-count", "50");
  await viewport.evaluate(element => { element.scrollTop = 3070 * 176; });
  await expect(page.getByRole("alert")).toHaveText("Failed to load products");
  await expect(viewport.locator('[data-placeholder-index="3070"]')).toHaveAttribute("aria-hidden", "true");
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(viewport.getByRole("heading", { name: "Product 3071", exact: true })).toBeVisible();
  await expect(page.getByRole("alert")).toHaveCount(0);
  expect(attempts).toBe(2);
});

test("tab crosses an unloaded page boundary and skips unavailable products", async ({ page }) => {
  const products: Array<{ stock: number }> = JSON.parse(await readFile("generated/products.json", "utf8"));
  let previous = 49;
  while (!products[previous].stock) previous--;
  let next = 50;
  while (!products[next].stock) next++;
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  await page.route(url => url.pathname === "/api/v1/products/pages" && url.searchParams.get("page") === "2", async route => {
    await held;
    await route.continue();
  });
  try {
    await page.goto("/products");
    const viewport = page.getByRole("list", { name: "Product results" });
    await expect(page.getByTestId("product-count")).toHaveAttribute("data-loaded-count", "50");
    await viewport.evaluate(element => { element.scrollTop = 46 * 176; });
    const source = viewport.locator(`[data-product-index="${previous}"] button`);
    await source.focus();
    await expect(source).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(source).toBeFocused();
    release();
    const target = viewport.locator(`[data-product-index="${next}"] button`);
    await expect(target).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(source).toBeFocused();
  } finally {
    release();
  }
});

test("filters the product catalog", async ({ page }) => {
  const consoleErrors = await openApp(page);

  await page.getByRole("link", { name: /products/i }).click();
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");

  await page
    .getByRole("textbox", { name: "Search products" })
    .fill("Product 4999");
  await expect(page.getByTestId("product-count")).toHaveText("1 products");
  await expect(page.getByRole("listitem").first()).toHaveAttribute(
    "aria-setsize",
    "1",
  );
  await expect(
    page.getByRole("heading", { name: "Product 4999", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".product-list-item img")).toHaveAttribute(
    "fetchpriority",
    "high",
  );
  await expect
    .poll(async () => visibleProductImages(page))
    .toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          productNumber: 4999,
          currentSrc: expect.stringMatching(
            /fixtures\/sports-(120|240)\.webp$/,
          ),
          naturalWidth: expect.any(Number),
        }),
      ]),
    );

  const viewport = page.getByRole("list", { name: "Product results" });
  await page.getByPlaceholder("Search products...").fill("");
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");
  await viewport.evaluate((element: HTMLElement) => {
    element.scrollTop = 176 * 3000;
  });
  await expect
    .poll(() =>
      viewport
        .locator("[data-product-index]")
        .first()
        .getAttribute("aria-posinset")
        .then(Number),
    )
    .toBeGreaterThan(2900);
  await page.locator(".category-select").selectOption("Books");
  await expect(page.getByTestId("product-count")).toHaveText("1000 products");
  await expect
    .poll(() => viewport.evaluate((element: HTMLElement) => element.scrollTop))
    .toBeLessThan(176);
  await expect(viewport.getByRole("listitem").first()).toHaveAttribute(
    "aria-posinset",
    "1",
  );
  await expect(
    viewport.getByRole("heading", { name: "Product 5", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".product-card").first()).toBeVisible();
  await expect(page.locator(".product-category").first()).toHaveText("Books");

  await page.locator(".category-select").selectOption("all");
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");
  await viewport.evaluate((element: HTMLElement) => {
    element.scrollTop = 176 * 3000;
  });
  await expect
    .poll(() =>
      viewport
        .locator("[data-product-index]")
        .first()
        .getAttribute("aria-posinset")
        .then(Number),
    )
    .toBeGreaterThan(2900);
  await page.getByPlaceholder("Search products...").fill("Product 4999");
  await expect(page.getByTestId("product-count")).toHaveText("1 products");
  await expect
    .poll(() => viewport.evaluate((element: HTMLElement) => element.scrollTop))
    .toBeLessThan(176);
  await expect(
    viewport.getByRole("heading", { name: "Product 4999", exact: true }),
  ).toBeVisible();

  expect(consoleErrors).toEqual([]);
});

test("clears both filters and returns focus to search after no matches", async ({
  page,
}) => {
  await page.goto("/products");
  const search = page.getByRole("textbox", { name: "Search products" });
  const category = page.getByRole("combobox", { name: /category/i });
  const list = page.getByRole("list", { name: "Product results" });
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");

  await category.selectOption("Books");
  await search.fill("no-matching-product");
  await expect(page.getByTestId("product-count")).toHaveText("0 products");
  await expect(
    page.getByRole("heading", { name: "No products found" }),
  ).toBeVisible();
  await expect(list).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(0);

  await expect(search).toHaveValue("no-matching-product");
  await expect(category).toHaveValue("Books");
  await page.getByRole("button", { name: "Clear filters" }).press("Enter");
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");
  await expect(category).toHaveValue("all");
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");
  await expect(
    list.getByRole("heading", { name: "Product 1", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "No products found" }),
  ).toHaveCount(0);
});

test("announces a failed catalog request instead of showing the no-match state", async ({
  page,
}) => {
  await page.route("**/api/v1/products/preview", (route) =>
    route.fulfill({ status: 503 }),
  );
  await page.goto("/products");

  await expect(page.getByRole("alert")).toHaveText("Failed to load products");
  await expect(page.getByText("Loading...", { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "No products found" }),
  ).toHaveCount(0);
  await expect(page.getByRole("list", { name: "Product results" })).toHaveCount(
    0,
  );
});

test("keeps SQL filter failures distinct from empty results and retries the active query", async ({ page }) => {
  await page.goto("/products");
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");
  const search = page.getByRole("textbox", { name: "Search products" });
  let requests = 0;
  await page.route(url => url.pathname === "/api/v1/products/pages" && url.searchParams.get("q") === "product 4999", route => {
    requests++;
    return requests === 1 ? route.fulfill({ status: 503 }) : route.continue();
  });
  await search.fill("Product 4999");
  await expect(page.getByRole("alert")).toHaveText("Failed to load products");
  await expect(page.getByRole("heading", { name: "No products found" })).toHaveCount(0);
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByTestId("product-count")).toHaveText("1 products");
  await expect(page.getByRole("heading", { name: "Product 4999", exact: true })).toBeVisible();
  expect(requests).toBe(2);
});

test("debounces text, clears pending work, and applies category changes immediately", async ({ page }) => {
  const clockStart = Date.now();
  await page.clock.install({ time: clockStart });
  await page.goto("/products");
  const count = page.getByTestId("product-count");
  const search = page.getByRole("textbox", { name: "Search products" });
  const category = page.getByRole("combobox", { name: /category/i });
  await expect(count).toHaveText("5000 products");
  await expect(count).toHaveAttribute("data-search-debounce", "150");
  await page.clock.pauseAt(clockStart + 60_000);

  const filters: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.pathname === "/api/v1/products/pages" && url.search) filters.push(url.search);
  });
  const setQuery = (value: string) => search.evaluate((element: HTMLInputElement, text) => {
    element.value = text;
    element.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);

  await setQuery("Product 49");
  await page.clock.runFor(100);
  await setQuery("Product 4999");
  await page.clock.runFor(149);
  expect(filters).toEqual([]);
  await expect(page.getByText("Loading...", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "No products found" })).toHaveCount(0);
  await page.clock.runFor(20);
  await page.clock.resume();
  await expect(count).toHaveText("1 products");
  await expect(page.getByRole("heading", {name: "Product 4999", exact: true})).toBeVisible();
  expect(filters).toEqual(["?q=product+4999&page=1"]);

  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await setQuery("obsolete");
  await page.clock.runFor(50);
  await setQuery("");
  await page.clock.runFor(200);
  expect(filters).toEqual(["?q=product+4999&page=1"]);
  await page.clock.resume();
  await expect(count).toHaveText("5000 products");

  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await setQuery("Product 499");
  await page.clock.runFor(40);
  const immediate = page.waitForRequest(request => {
    const url = new URL(request.url());
    return url.pathname === "/api/v1/products/pages" && url.searchParams.get("q") === "product 499" &&
      url.searchParams.get("category") === "Books";
  });
  await category.evaluate((element: HTMLSelectElement) => {
    element.value = "Books";
    element.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.clock.runFor(30);
  await immediate;
  await page.clock.runFor(200);
  await page.clock.resume();
  await expect(count).toHaveAttribute("data-applied-query", "Product 499");
  await expect(count).toHaveAttribute("data-applied-category", "Books");
  expect(filters).toEqual(["?q=product+4999&page=1", "?q=product+499&category=Books&page=1"]);
});

test("keeps product controls inside the viewport on narrow screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/products");

  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const productsLink = navigation.getByRole("link", { name: "Products" });
  const search = page.getByRole("textbox", { name: "Search products" });
  const category = page.getByRole("combobox", { name: /category/i });
  const viewport = page.getByRole("list", { name: "Product results" });
  const addToCart = viewport
    .getByRole("button", { name: "Add to Cart" })
    .first();
  await expect(addToCart).toBeVisible();
  await expect(productsLink).toHaveAttribute("aria-current", "page");
  for (const control of [productsLink, search, category, addToCart]) {
    expect((await control.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  const bounds = await Promise.all([
    addToCart.boundingBox(),
    viewport.boundingBox(),
    viewport.getByRole("listitem").first().boundingBox(),
  ]);
  expect(bounds[0]).not.toBeNull();
  expect(bounds[1]).not.toBeNull();
  expect(bounds[1]!.y).toBeLessThan(260);
  expect(bounds[2]?.height).toBe(176);
  expect(bounds[0]!.x).toBeGreaterThanOrEqual(bounds[1]!.x);
  expect(bounds[0]!.x + bounds[0]!.width).toBeLessThanOrEqual(
    bounds[1]!.x + bounds[1]!.width,
  );
  expect(bounds[0]!.y).toBeGreaterThanOrEqual(bounds[1]!.y);
  expect(bounds[0]!.y + bounds[0]!.height).toBeLessThanOrEqual(
    bounds[1]!.y + bounds[1]!.height,
  );
});

test("skips disabled product buttons at both virtual-scroll keyboard boundaries", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/products?catalog-mode=full");
  await expect(page.getByTestId("product-count")).toHaveText("5000 products");

  const products = (await page.request
    .get("/api/v1/products")
    .then((response) => response.json())) as Array<{ stock: number }>;
  const stocks = products.map((product) => product.stock);
  const viewport = page.getByRole("list", { name: "Product results" });
  await loadRemainingProducts(page);

  const endDisabledIndex = await findDisabledRenderedBoundary(
    viewport,
    stocks,
    "end",
  );
  expect(endDisabledIndex).toBeGreaterThan(0);
  await expect(viewport.locator("[data-product-index]").last()).toHaveAttribute(
    "data-product-index",
    String(endDisabledIndex),
  );
  await viewport
    .locator(`[data-product-index="${endDisabledIndex - 1}"] button`)
    .focus();
  await page.keyboard.press("Tab");
  await expect
    .poll(() =>
      page.evaluate(() =>
        Number(
          document.activeElement?.closest<HTMLElement>("[data-product-index]")
            ?.dataset["productIndex"] ?? -1,
        ),
      ),
    )
    .toBe(endDisabledIndex + 1);

  const startDisabledIndex = await findDisabledRenderedBoundary(
    viewport,
    stocks,
    "start",
  );
  expect(startDisabledIndex).toBeGreaterThan(0);
  await expect(
    viewport.locator("[data-product-index]").first(),
  ).toHaveAttribute("data-product-index", String(startDisabledIndex));
  await viewport
    .locator(`[data-product-index="${startDisabledIndex + 1}"] button`)
    .focus();
  await page.keyboard.press("Shift+Tab");
  await expect
    .poll(() =>
      page.evaluate(() =>
        Number(
          document.activeElement?.closest<HTMLElement>("[data-product-index]")
            ?.dataset["productIndex"] ?? -1,
        ),
      ),
    )
    .toBe(startDisabledIndex - 1);

  expect(
    await findDisabledRenderedBoundary(viewport, stocks, "end"),
  ).toBeGreaterThan(0);
  const pendingTarget = await viewport.evaluate((element) => {
    const lastRow = [
      ...element.querySelectorAll<HTMLElement>("[data-product-index]"),
    ].at(-1)!;
    const source = lastRow.previousElementSibling!.querySelector("button")!;
    source.focus({ preventScroll: true });
    const handled = !source.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Tab",
        bubbles: true,
        cancelable: true,
      }),
    );
    document.querySelector<HTMLInputElement>("#search-products")!.focus();
    return { handled, index: Number(lastRow.dataset["productIndex"]) + 1 };
  });
  expect(pendingTarget.handled).toBe(true);
  await expect(
    viewport.locator(`[data-product-index="${pendingTarget.index}"]`),
  ).toBeAttached();
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
  await expect(
    page.getByRole("textbox", { name: "Search products" }),
  ).toBeFocused();
});

test("keeps product controls inside rows when the root text size is enlarged", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/products");

  const viewport = page.getByRole("list", { name: "Product results" });
  const row = viewport.getByRole("listitem").first();
  const card = row.locator(".product-card");
  const button = card.getByRole("button");
  await expect(row).toBeVisible();
  expect((await row.boundingBox())?.height).toBe(176);
  const stylesheet = await page.addStyleTag({
    content: "html { height: 100%; }",
  });
  await stylesheet.evaluate(async (style) => {
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
    (style as HTMLStyleElement).sheet!.insertRule("html { font-size: 200%; }");
  });
  await expect(button).toBeVisible();
  await expect
    .poll(() => row.boundingBox().then((bounds) => bounds?.height))
    .toBeGreaterThan(176);
  const [rowBounds, cardBounds, buttonBounds] = await Promise.all([
    row.boundingBox(),
    card.boundingBox(),
    button.boundingBox(),
  ]);
  expect(rowBounds).not.toBeNull();
  expect(cardBounds).not.toBeNull();
  expect(buttonBounds).not.toBeNull();
  expect(rowBounds!.height).toBeGreaterThan(176);
  expect(buttonBounds!.x).toBeGreaterThanOrEqual(cardBounds!.x);
  expect(buttonBounds!.x + buttonBounds!.width).toBeLessThanOrEqual(
    cardBounds!.x + cardBounds!.width,
  );
  expect(buttonBounds!.y).toBeGreaterThanOrEqual(cardBounds!.y);
  expect(buttonBounds!.y + buttonBounds!.height).toBeLessThanOrEqual(
    cardBounds!.y + cardBounds!.height,
  );

  await page.setViewportSize({ width: 500, height: 720 });
  await expect
    .poll(() =>
      button.evaluate(
        (element) =>
          element.getBoundingClientRect().right -
          element.closest(".product-card")!.getBoundingClientRect().right,
      ),
    )
    .toBeLessThanOrEqual(0);
});

test("selects and decodes responsive product image sources and keeps recycled images lazy", async ({
  browser,
  baseURL,
}) => {
  for (const deviceScaleFactor of [1, 2]) {
    const context = await browser.newContext({ baseURL, deviceScaleFactor });
    const page = await context.newPage();
    try {
      await page.goto("/products");
      const firstImage = page
        .locator(".product-list-item")
        .first()
        .locator("img");
      const webpSource =
        deviceScaleFactor === 1
          ? /fixtures\/electronics-120\.webp$/
          : /fixtures\/electronics-240\.webp$/;
      const selectedWidth = deviceScaleFactor * 120;
      await expect
        .poll(() => firstImage.evaluate((image) => image.currentSrc))
        .toMatch(webpSource);
      await expect
        .poll(() =>
          firstImage.evaluate(async (image) => {
            await image.decode();
            return image.naturalWidth;
          }),
        )
        .toBe(120);

      if (deviceScaleFactor === 2) {
        await firstImage
          .locator("xpath=..")
          .locator("source")
          .evaluate((source) => source.remove());
        await expect
          .poll(() => firstImage.evaluate((image) => image.currentSrc))
          .toMatch(/fixtures\/electronics-240\.jpg$/);
        await expect
          .poll(() =>
            firstImage.evaluate(async (image) => {
              await image.decode();
              return image.naturalWidth;
            }),
          )
          .toBe(120);
        await page.reload();
        await expect
          .poll(() => firstImage.evaluate((image) => image.currentSrc))
          .toMatch(webpSource);
      }

      const viewport = page.getByRole("list", { name: "Product results" });
      await viewport.evaluate((element: HTMLElement) => {
        element.scrollTop = 176 * 100;
      });
      await expect(viewport.locator('[data-product-index="100"]')).toBeAttached();
      const recycledImage = viewport
        .locator(".product-list-item[data-product-index]")
        .first()
        .locator("img");
      await expect
        .poll(() => recycledImage.getAttribute("loading"))
        .toBe("lazy");
      await expect(recycledImage).not.toHaveAttribute("fetchpriority", "high");
      await expect
        .poll(async () => {
          const images = await visibleProductImages(page);
          return (
            images.length > 0 &&
            images.every(
              ({ productNumber, currentSrc, naturalWidth }) =>
                currentSrc.includes(
                  `/fixtures/${productCategories[(productNumber - 1) % productCategories.length]}-`,
                ) &&
                currentSrc.endsWith(`-${selectedWidth}.webp`) &&
                naturalWidth === 120,
            )
          );
        })
        .toBe(true);
    } finally {
      await context.close();
    }
  }
});

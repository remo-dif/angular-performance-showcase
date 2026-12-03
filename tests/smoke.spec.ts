import { expect, type Locator, type Page, test } from '@playwright/test';

const productCategories = ['electronics', 'clothing', 'home', 'sports', 'books'];

async function openApp(page: Page): Promise<string[]> {
  const consoleErrors: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(message.text());
    }
  });

  page.on('pageerror', (error) => {
    consoleErrors.push(error.message);
  });

  await page.goto('/');
  return consoleErrors;
}

async function visibleProductImages(page: Page) {
  return page.locator('.product-list-item').evaluateAll(async (items) => {
    const viewport = document.querySelector('cdk-virtual-scroll-viewport')!;
    const viewportRect = viewport.getBoundingClientRect();
    const visibleItems = items.filter((item) => {
      const rect = item.getBoundingClientRect();
      return rect.bottom > viewportRect.top && rect.top < viewportRect.bottom;
    });

    return Promise.all(visibleItems.map(async (item) => {
      const match = item.querySelector('.product-name')!.textContent!.match(/Product (\d+)/)!;
      const image = item.querySelector('img')!;
      await image.decode();
      return {
        productNumber: Number(match[1]),
        currentSrc: image.currentSrc,
        naturalWidth: image.naturalWidth,
      };
    }));
  });
}

async function scrollToRenderedBoundary(
  viewport: Locator,
  productIndex: number,
  boundary: 'start' | 'end',
): Promise<void> {
  const aligned = await viewport.evaluate(async (element: HTMLElement, target) => {
    const itemSize = Number.parseFloat(getComputedStyle(element).getPropertyValue('--product-item-size'));
    for (let offset = -20; offset <= 20; offset++) {
      element.scrollTop = Math.max(0, (target.productIndex + offset) * itemSize);
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      const items = [...element.querySelectorAll<HTMLElement>('[data-product-index]')];
      const item = target.boundary === 'start' ? items[0] : items.at(-1);
      if (Number(item?.dataset['productIndex']) === target.productIndex) return true;
    }
    return false;
  }, { productIndex, boundary });
  expect(aligned, `product ${productIndex} reaches the rendered ${boundary} boundary`).toBe(true);
}

test('loads the dashboard and feature routes', async ({ page }) => {
  const consoleErrors = await openApp(page);

  await expect(page.getByRole('heading', { name: /welcome to performance dashboard/i })).toBeVisible();
  await expect(page.getByText('Angular 22', { exact: true })).toBeVisible();

  await page.getByRole('link', { name: /products/i }).click();
  await expect(page.getByRole('heading', { name: /product catalog/i })).toBeVisible();
  await expect(page.getByTestId('product-count')).toHaveText('5000 products');
  const viewport = page.getByRole('list', { name: 'Product results' });
  await expect(viewport).toHaveAttribute('tabindex', '0');
  const firstProduct = viewport.getByRole('listitem').first();
  await expect(firstProduct).toHaveAttribute('aria-posinset', '1');
  await expect(firstProduct).toHaveAttribute('aria-setsize', '5000');
  expect(await page.locator('.product-card').count()).toBeLessThan(50);
  const firstProductImage = page.locator('.product-card img').first();
  await expect(firstProductImage).toHaveAttribute('fetchpriority', 'high');
  await expect(firstProductImage).toHaveAttribute('width', '120');
  await expect(firstProductImage).toHaveAttribute('height', '120');
  await expect(page.locator('.product-card picture source').first()).toHaveAttribute('type', 'image/webp');
  await expect(firstProductImage).toHaveAttribute('srcset', /electronics-120\.jpg 1x, fixtures\/electronics-240\.jpg 2x/);
  await expect(page.locator('.product-card img').nth(3)).toHaveAttribute('loading', 'lazy');
  await expect.poll(async () => visibleProductImages(page)).toEqual(expect.arrayContaining([
    expect.objectContaining({
      productNumber: 1,
      currentSrc: expect.stringMatching(/fixtures\/electronics-(120|240)\.webp$/),
      naturalWidth: expect.any(Number),
    }),
  ]));

  await viewport.focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('.product-card').first().getByRole('button')).toBeFocused();
  const initialLastIndex = await viewport.locator('[data-product-index]').last()
    .getAttribute('data-product-index');
  for (let index = 0; index <= Number(initialLastIndex); index++) {
    await page.keyboard.press('Tab');
  }
  await expect.poll(() => page.evaluate(() => {
    const focusedItem = document.activeElement?.closest<HTMLElement>('[data-product-index]');
    return Number(focusedItem?.dataset['productIndex'] ?? -1);
  })).toBeGreaterThan(Number(initialLastIndex));

  await viewport.evaluate((element: HTMLElement) => { element.scrollTop = 176 * 100; });
  await expect.poll(() => viewport.locator('[data-product-index]').first()
    .getAttribute('data-product-index').then(Number)).toBeGreaterThan(50);
  const firstVisibleIndex = Number(await viewport.locator('[data-product-index]').first()
    .getAttribute('data-product-index'));
  await viewport.locator('.product-card button').first().focus();
  await page.keyboard.press('Shift+Tab');
  await expect.poll(() => page.evaluate(() => {
    const focusedItem = document.activeElement?.closest<HTMLElement>('[data-product-index]');
    return Number(focusedItem?.dataset['productIndex'] ?? -1);
  })).toBe(firstVisibleIndex - 1);

  await viewport.focus();
  await page.keyboard.press('PageDown');
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await expect.poll(async () => {
    const images = await visibleProductImages(page);
    return images.length > 0 && images.every(({ productNumber, currentSrc, naturalWidth }) =>
      currentSrc.includes(`/fixtures/${productCategories[(productNumber - 1) % productCategories.length]}-`) &&
      /-(120|240)\.webp$/.test(currentSrc) && naturalWidth > 0);
  }).toBe(true);

  await page.getByRole('link', { name: /analytics/i }).click();
  await expect(page.getByRole('heading', { name: /analytics dashboard/i })).toBeVisible();
  await expect(page.getByTestId('order-chart')).toHaveAttribute('points', / /);

  await page.getByRole('link', { name: /orders/i }).click();
  await expect(page.getByRole('heading', { name: /orders management/i })).toBeVisible();
  await expect(page.getByText('20000 orders', { exact: true })).toBeVisible();

  await page.getByRole('link', { name: /settings/i }).click();
  await expect(page.getByRole('heading', { name: /settings/i })).toBeVisible();

  expect(consoleErrors).toEqual([]);
});

test('filters the product catalog', async ({ page }) => {
  const consoleErrors = await openApp(page);

  await page.getByRole('link', { name: /products/i }).click();
  await expect(page.getByTestId('product-count')).toHaveText('5000 products');

  await page.getByRole('textbox', { name: 'Search products' }).fill('Product 4999');
  await expect(page.getByTestId('product-count')).toHaveText('1 products');
  await expect(page.getByRole('listitem').first()).toHaveAttribute('aria-setsize', '1');
  await expect(page.getByRole('heading', { name: 'Product 4999', exact: true })).toBeVisible();
  await expect(page.locator('.product-list-item img')).toHaveAttribute('fetchpriority', 'high');
  await expect.poll(async () => visibleProductImages(page)).toEqual(expect.arrayContaining([
    expect.objectContaining({
      productNumber: 4999,
      currentSrc: expect.stringMatching(/fixtures\/sports-(120|240)\.webp$/),
      naturalWidth: expect.any(Number),
    }),
  ]));

  const viewport = page.getByRole('list', { name: 'Product results' });
  await page.getByPlaceholder('Search products...').fill('');
  await expect(page.getByTestId('product-count')).toHaveText('5000 products');
  await viewport.evaluate((element: HTMLElement) => { element.scrollTop = 176 * 3000; });
  await expect.poll(() => viewport.locator('[data-product-index]').first()
    .getAttribute('aria-posinset').then(Number)).toBeGreaterThan(2900);
  await page.locator('.category-select').selectOption('Books');
  await expect(page.getByTestId('product-count')).toHaveText('1000 products');
  await expect.poll(() => viewport.evaluate((element: HTMLElement) => element.scrollTop)).toBeLessThan(176);
  await expect(viewport.getByRole('listitem').first()).toHaveAttribute('aria-posinset', '1');
  await expect(viewport.getByRole('heading', { name: 'Product 5', exact: true })).toBeVisible();
  await expect(page.locator('.product-card').first()).toBeVisible();
  await expect(page.locator('.product-category').first()).toHaveText('Books');

  await page.locator('.category-select').selectOption('all');
  await expect(page.getByTestId('product-count')).toHaveText('5000 products');
  await viewport.evaluate((element: HTMLElement) => { element.scrollTop = 176 * 3000; });
  await expect.poll(() => viewport.locator('[data-product-index]').first()
    .getAttribute('aria-posinset').then(Number)).toBeGreaterThan(2900);
  await page.getByPlaceholder('Search products...').fill('Product 4999');
  await expect(page.getByTestId('product-count')).toHaveText('1 products');
  await expect.poll(() => viewport.evaluate((element: HTMLElement) => element.scrollTop)).toBeLessThan(176);
  await expect(viewport.getByRole('heading', { name: 'Product 4999', exact: true })).toBeVisible();

  expect(consoleErrors).toEqual([]);
});

test('keeps product controls inside the viewport on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/products');

  const viewport = page.getByRole('list', { name: 'Product results' });
  const addToCart = viewport.getByRole('button', { name: 'Add to Cart' }).first();
  await expect(addToCart).toBeVisible();
  const bounds = await Promise.all([
    addToCart.boundingBox(),
    viewport.boundingBox(),
    viewport.getByRole('listitem').first().boundingBox(),
  ]);
  expect(bounds[0]).not.toBeNull();
  expect(bounds[1]).not.toBeNull();
  expect(bounds[2]?.height).toBe(176);
  expect(bounds[0]!.x).toBeGreaterThanOrEqual(bounds[1]!.x);
  expect(bounds[0]!.x + bounds[0]!.width).toBeLessThanOrEqual(bounds[1]!.x + bounds[1]!.width);
  expect(bounds[0]!.y).toBeGreaterThanOrEqual(bounds[1]!.y);
  expect(bounds[0]!.y + bounds[0]!.height).toBeLessThanOrEqual(bounds[1]!.y + bounds[1]!.height);
});

test('skips disabled product buttons at both virtual-scroll keyboard boundaries', async ({ page }) => {
  await page.goto('/products');
  await expect(page.getByTestId('product-count')).toHaveText('5000 products');

  const products = await page.request.get('/fixtures/products.json').then(response => response.json()) as
    Array<{ stock: number }>;
  const disabledIndex = products.findIndex((product, index) =>
    index > 0 && index < products.length - 1 &&
    product.stock === 0 && products[index - 1].stock > 0 && products[index + 1].stock > 0);
  expect(disabledIndex).toBeGreaterThan(0);

  const beforeIndex = disabledIndex - 1;
  const afterIndex = disabledIndex + 1;
  const viewport = page.getByRole('list', { name: 'Product results' });

  await scrollToRenderedBoundary(viewport, beforeIndex, 'end');
  await viewport.locator(`[data-product-index="${beforeIndex}"] button`).focus();
  await page.keyboard.press('Tab');
  await expect.poll(() => page.evaluate(() => Number(
    document.activeElement?.closest<HTMLElement>('[data-product-index]')?.dataset['productIndex'] ?? -1,
  ))).toBe(afterIndex);

  await scrollToRenderedBoundary(viewport, afterIndex, 'start');
  await viewport.locator(`[data-product-index="${afterIndex}"] button`).focus();
  await page.keyboard.press('Shift+Tab');
  await expect.poll(() => page.evaluate(() => Number(
    document.activeElement?.closest<HTMLElement>('[data-product-index]')?.dataset['productIndex'] ?? -1,
  ))).toBe(beforeIndex);
});

test('keeps product controls inside rows when the root text size is enlarged', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.route('**/products', async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    await route.fulfill({
      response,
      body: html.replace('<head>', '<head><style>html { font-size: 200% !important; }</style>'),
    });
  });
  await page.goto('/products');

  const viewport = page.getByRole('list', { name: 'Product results' });
  const row = viewport.getByRole('listitem').first();
  const card = row.locator('.product-card');
  const button = card.getByRole('button');
  await expect(button).toBeVisible();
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
  expect(buttonBounds!.x + buttonBounds!.width).toBeLessThanOrEqual(cardBounds!.x + cardBounds!.width);
  expect(buttonBounds!.y).toBeGreaterThanOrEqual(cardBounds!.y);
  expect(buttonBounds!.y + buttonBounds!.height).toBeLessThanOrEqual(cardBounds!.y + cardBounds!.height);
});

test('selects and decodes responsive product image sources and keeps recycled images lazy', async ({ browser, baseURL }) => {
  for (const deviceScaleFactor of [1, 2]) {
    const context = await browser.newContext({ baseURL, deviceScaleFactor });
    const page = await context.newPage();
    try {
      await page.goto('/products');
      const firstImage = page.locator('.product-list-item').first().locator('img');
      const webpSource = deviceScaleFactor === 1
        ? /fixtures\/electronics-120\.webp$/
        : /fixtures\/electronics-240\.webp$/;
      const selectedWidth = deviceScaleFactor * 120;
      await expect.poll(() => firstImage.evaluate(image => image.currentSrc)).toMatch(webpSource);
      await expect.poll(() => firstImage.evaluate(async (image) => {
        await image.decode();
        return image.naturalWidth;
      })).toBe(120);

      if (deviceScaleFactor === 2) {
        await firstImage.locator('xpath=..').locator('source').evaluate(source => source.remove());
        await expect.poll(() => firstImage.evaluate(image => image.currentSrc))
          .toMatch(/fixtures\/electronics-240\.jpg$/);
        await expect.poll(() => firstImage.evaluate(async (image) => {
          await image.decode();
          return image.naturalWidth;
        })).toBe(120);
        await page.reload();
        await expect.poll(() => firstImage.evaluate(image => image.currentSrc)).toMatch(webpSource);
      }

      const viewport = page.getByRole('list', { name: 'Product results' });
      await viewport.evaluate((element: HTMLElement) => { element.scrollTop = 176 * 100; });
      const recycledImage = viewport.locator('.product-list-item').first().locator('img');
      await expect.poll(() => recycledImage.getAttribute('loading')).toBe('lazy');
      await expect(recycledImage).not.toHaveAttribute('fetchpriority', 'high');
      await expect.poll(async () => {
        const images = await visibleProductImages(page);
        return images.length > 0 && images.every(({ productNumber, currentSrc, naturalWidth }) =>
          currentSrc.includes(`/fixtures/${productCategories[(productNumber - 1) % productCategories.length]}-`) &&
          currentSrc.endsWith(`-${selectedWidth}.webp`) && naturalWidth === 120);
      }).toBe(true);
    } finally {
      await context.close();
    }
  }
});

import { expect, type Page, test } from '@playwright/test';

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

  await viewport.focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('.product-card').first().getByRole('button')).toBeFocused();
  await viewport.focus();
  await page.keyboard.press('PageDown');
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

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

  await page.getByPlaceholder('Search products...').fill('Product 1');
  await page.locator('.category-select').selectOption('Books');
  await expect(page.locator('.product-card').first()).toBeVisible();
  await expect(page.locator('.product-category').first()).toHaveText('Books');

  expect(consoleErrors).toEqual([]);
});

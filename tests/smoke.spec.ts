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
  await expect(page.locator('.product-card')).toHaveCount(5000);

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
  await expect(page.getByRole('heading', { name: 'Product 4999', exact: true })).toBeVisible();

  await page.getByPlaceholder('Search products...').fill('Product 1');
  await page.locator('.category-select').selectOption('Books');
  await expect(page.locator('.product-card').first()).toBeVisible();
  await expect(page.locator('.product-category').first()).toHaveText('Books');

  expect(consoleErrors).toEqual([]);
});

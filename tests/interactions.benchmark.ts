import { devices, expect, test } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const scenarios = [
  { name: 'search', event: 'input', target: '#search-products', ready: '[data-testid="product-count"]', text: '0 products' },
  { name: 'category', event: 'change', target: '#category', ready: '[data-testid="product-count"]', text: '1000 products' },
  { name: 'navigation', event: 'click', target: 'a[href="/analytics"]', ready: 'app-analytics h1', text: 'Analytics Dashboard' },
] as const;

for (const scenario of scenarios) {
  test(`measures ${scenario.name}`, async ({ browser, baseURL }) => {
    const repetitions = [];
    for (let run = 1; run <= 7; run++) {
      console.log(`Interaction ${scenario.name} ${run}/7`);
      const page = await browser.newPage({ ...devices['Desktop Chrome'], baseURL });
      try {
        await page.goto('/products', { waitUntil: 'load', timeout: 30_000 });
        await expect(page.getByTestId('product-count')).toHaveText('5000 products');
        await expect.poll(() => page.evaluate(() => {
          const images = new Map([...document.images].map(image => [image.src, image]));
          return images.size > 0 && [...images.values()].every(image => image.complete && image.naturalWidth > 0);
        }), { message: 'local fixture images loaded', timeout: 15_000 }).toBe(true);
        await page.evaluate(({ event, target, ready, text }) => {
          const events: PerformanceEntry[] = [];
          const observer = new PerformanceObserver(list => events.push(...list.getEntries()));
          if (PerformanceObserver.supportedEntryTypes.includes('event')) {
            const options = { type: 'event', durationThreshold: 16 };
            observer.observe(options);
          }
          document.querySelector(target)!.addEventListener(event, () => {
              const start = performance.mark('benchmark-start').startTime;
              const checkFrame = () => {
                if (document.querySelector(ready)?.textContent?.trim() !== text) {
                  requestAnimationFrame(checkFrame);
                  return;
                }
                requestAnimationFrame(() => {
                  const duration = performance.measure('action-to-ready-frame', 'benchmark-start').duration;
                  events.push(...observer.takeRecords());
                  observer.disconnect();
                  Reflect.set(window, 'benchmarkResult', {
                    durationMs: duration,
                    events: events.filter(entry => entry.startTime + entry.duration >= start)
                      .map(entry => entry.toJSON()),
                  });
                });
              };
              requestAnimationFrame(checkFrame);
          }, { once: true, capture: true });
        }, scenario);
        const target = page.locator(scenario.target);
        if (scenario.name === 'search') await target.press('x');
        else if (scenario.name === 'category') await target.selectOption('Books');
        else await target.click();
        await expect(page.locator(scenario.ready)).toHaveText(scenario.text);
        await expect.poll(() => page.evaluate(() => Boolean(Reflect.get(window, 'benchmarkResult'))), {
          message: 'action-to-ready-frame performance entry',
        }).toBe(true);
        const result = await page.evaluate(() => Reflect.get(window, 'benchmarkResult')) as {
          durationMs: number;
          events: unknown[];
        };
        repetitions.push({ run, ...result });
      } finally {
        await page.close();
      }
    }

    const samples = repetitions.map(sample => sample.durationMs).sort((a, b) => a - b);
    await writeFile(`${process.env['BENCHMARK_OUTPUT']}/interactions/${scenario.name}.json`, JSON.stringify({
      environment: JSON.parse(process.env['BENCHMARK_ENVIRONMENT']!),
      metric: 'action-to-ready-frame',
      repetitions,
      medianMs: samples[3],
    }, null, 2) + '\n');
  });
}

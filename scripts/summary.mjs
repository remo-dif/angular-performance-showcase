import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const lighthouseAudits = [
  'first-contentful-paint', 'largest-contentful-paint', 'speed-index',
  'total-blocking-time', 'cumulative-layout-shift', 'total-byte-weight',
  'dom-size', 'mainthread-work-breakdown', 'interactive',
];

export function lcpSelector(report) {
  const items = report.audits['largest-contentful-paint-element']?.details?.items;
  return items?.[0]?.items?.[0]?.node?.selector ?? items?.[0]?.node?.selector ??
    report.audits['lcp-lazy-loaded']?.details?.items?.[0]?.node?.selector ?? null;
}

function row(scenario, metric, samples) {
  const sorted = samples.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return `| ${scenario} | ${metric} | 0 | — | — | — | — |`;
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const p75 = sorted[Math.ceil(sorted.length * 0.75) - 1];
  return `| ${scenario} | ${metric} | ${sorted.length} | ${median.toFixed(2)} | ${p75.toFixed(2)} | ${sorted[0].toFixed(2)} | ${sorted.at(-1).toFixed(2)} |`;
}

function rangeSummary(samples) {
  const sorted = samples.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return '—';
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  return `${median.toFixed(2)} (${sorted[0].toFixed(2)}–${sorted.at(-1).toFixed(2)})`;
}

export async function summarize(directory) {
  const read = async path => JSON.parse(await readFile(`${directory}/${path}`, 'utf8'));
  const { environment, chunks } = await read('bundle.json');
  if (environment.ordersGridBenchmark) {
    const { repetitions, repetitionsPerScenario, networkConditions, modes = ['table', 'grid'], scrollModes } = await read('orders-grid/comparison.json');
    const fields = [
      ['Ready frame (ms)', 'durationMs'], ['Total transfer bytes', 'transferBytes'],
      ['API transfer bytes', 'apiTransferBytes'], ['JS/CSS transfer bytes', 'jsCssTransferBytes'],
      ['JS/CSS decoded bytes', 'jsCssDecodedBytes'], ['DOM elements', 'domElements'],
      ['Rendered rows', 'renderedRows'], ['API requests', 'apiRequests'], ['HTTP 304 responses', 'api304'],
      ['Long tasks', 'longTaskCount'], ['Window blocking (ms)', 'blockingMs'],
    ];
    const rows = [];
    const scrollVariants = scrollModes ?? (repetitions.some(run => run.table?.cold?.scrollLast || run.grid?.cold?.scrollLast) ? modes : []);
    for (const mode of modes) {
      const phases = ['initial', 'next', 'previous'];
      if (scrollVariants.includes(mode)) phases.push('scrollLast');
      for (const state of ['cold', 'warm']) for (const phase of phases) {
        for (const [label, key] of fields) rows.push(row(`${mode}-${state}-${phase}`, label,
          repetitions.map(run => run[mode]?.[state]?.[phase]?.[key])));
      }
    }
    await writeFile(`${directory}/summary.md`, [
      '# Orders grid benchmark', '',
      ...Object.entries(environment).map(([key, value]) => `- ${key}: ${value}`), '',
      ...(scrollVariants.length ? ['Scroll-last measures from a programmatic scroll to the end of the current page until the last record intersects the viewport and the next animation-frame callback.'] : []),
      `${modes.length === 2 ? 'Both variants' : 'All three variants'} use 50-record server pages and the same API. Each ${modes.length === 2 ? 'pair' : 'repetition'} uses a fresh browser context per mode, with a second document for the warm visit. Next and Previous are measured from pointerdown to the next animation-frame callback with the correct first record and total. Window blocking sums long-task portions beyond 50 ms intersecting the measurement window. It is not Lighthouse TBT.`,
      '', '| Scenario | Metric | Samples | Median | p75 | Min | Max |', '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
      ...rows, '', `- ${repetitions.filter(run => modes.every(mode => !run[mode + 'Error'])).length}/${repetitionsPerScenario} complete ${modes.length === 2 ? 'pairs' : 'repetitions'}. Network: ${JSON.stringify(networkConditions)}.`, '',
    ].join('\n'));
    return;
  }
  if (environment.productPaginationBenchmark) {
    const rows = [];
    const coverage = [];
    const fields = [
      ['Ready frame (ms)', 'durationMs'], ['API transfer bytes', 'apiTransferBytes'],
      ['API decoded body bytes', 'apiDecodedBytes'], ['API requests', 'apiRequests'],
      ['HTTP 304 responses', 'api304'], ['Loaded products', 'loadedProducts'],
    ];
    for (const file of (await readdir(`${directory}/pagination`)).filter(name => name.endsWith('.json')).sort()) {
      const { scenario, repetitions, repetitionsPerScenario, networkConditions, expected } = await read(`pagination/${file}`);
      const phases = scenario === 'browse' ? ['initial', 'jumpCold', 'jumpWarm'] : ['initial', 'filterCold', 'jumpCold', 'jumpWarm', 'filterWarm'];
      coverage.push(`- ${scenario}: ${repetitions.filter(run => phases.every(phase => run.full?.[phase] && run.paged?.[phase]) && !run.fullError && !run.pagedError).length}/${repetitionsPerScenario} complete pairs. Target: ${expected.target}. Network: ${JSON.stringify(networkConditions)}.`);
      for (const mode of ['full', 'paged']) for (const phase of phases) {
        for (const [label, key] of fields) rows.push(row(`${scenario}-${mode}-${phase}`, label,
          repetitions.map(run => run[mode]?.[phase]?.[key])));
      }
    }
    await writeFile(`${directory}/summary.md`, [
      '# Product pagination benchmark', '',
      ...Object.entries(environment).map(([key, value]) => `- ${key}: ${value}`), '',
      'Both modes start with the same preview. Cold jump navigates directly to the target index, continuing the old preview scroll after the full download. Warm jump returns to the start and revisits that index in the same document. Search phases apply or reapply the same filter. The ready frame checks the target product, position, total and visibility.',
      'Product API bytes include page prefetches that complete during the phase, including those finishing after the target-ready frame. Loaded products counts the actual loaded records, excluding placeholders.',
      '', '| Scenario | Metric | Samples | Median | p75 | Min | Max |', '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
      ...rows, '', '## Coverage', '', ...coverage, '',
    ].join('\n'));
    return;
  }
  if (environment.productSearchBenchmark) {
    const rows = [];
    const coverage = [];
    const debounceBenchmark = environment.productSearchDebounceBenchmark;
    const modes = debounceBenchmark ? ['immediate', 'debounced'] : ['client', 'server'];
    const backendByAction = new Map();
    if (debounceBenchmark) {
      const { observations } = await read('api-observations.json');
      for (const observation of observations) {
        const metrics = backendByAction.get(observation.actionId) ?? { backendQueries: 0, backendPreparationMs: 0 };
        metrics.backendQueries++;
        metrics.backendPreparationMs += observation.queryMs + observation.encodeMs;
        backendByAction.set(observation.actionId, metrics);
      }
    }
    const fields = [
      ['Ready frame (ms)', 'durationMs'],
      ...(debounceBenchmark ? [
        ['Last input to ready frame (ms)', 'lastInputToReadyMs'],
        ['Completed backend searches', 'backendQueries'],
        ['Summed backend preparation (ms)', 'backendPreparationMs'],
      ] : []), ['API transfer bytes', 'apiTransferBytes'],
      ['API encoded body bytes', 'apiEncodedBytes'], ['API decoded body bytes', 'apiDecodedBytes'],
      ['CDP received body bytes', 'apiWireBodyBytes'], ['API requests', 'apiRequests'],
      ['Canceled requests', 'apiCanceled'], ['HTTP 304 responses', 'api304'],
      ['Long tasks', 'longTaskCount'], ['Blocking (ms)', 'blockingMs'],
    ];
    for (const file of (await readdir(`${directory}/search`)).filter(name => name.endsWith('.json')).sort()) {
      const { scenario, expected, repetitions, repetitionsPerScenario, networkConditions } = await read(`search/${file}`);
      coverage.push(`- ${scenario.name}: ${repetitions.filter(run => modes.every(mode => run[mode]?.cold && run[mode]?.warm && !run[mode + 'Error'])).length}/${repetitionsPerScenario} complete pairs. Expected ${expected.count} products. Network: ${JSON.stringify(networkConditions)}.`);
      for (const mode of modes) for (const state of ['cold', 'warm']) {
        for (const [label, key] of fields) rows.push(row(`${scenario.name}-${mode}-${state}`, label,
          repetitions.map(run => {
            const sample = run[mode]?.[state];
            if (!sample) return undefined;
            return key === 'backendQueries' || key === 'backendPreparationMs'
              ? backendByAction.get(sample.actionId)?.[key]
              : sample[key];
          })));
      }
    }
    await writeFile(`${directory}/summary.md`, [
      debounceBenchmark ? '# Server search debounce benchmark' : '# Product search benchmark', '',
      ...Object.entries(environment).map(([key, value]) => `- ${key}: ${value}`), '',
      'Cold search starts from the preview in a fresh browser context. Warm search repeats the same filter after clearing it in the same document. The interval runs from the first input/change event to the next animation-frame callback with the correct result count, first row and applied filters.',
      'API transfer bytes cover Resource Timing entries completed in the action window. CDP received body bytes also record reported data for canceled requests.',
      debounceBenchmark
        ? 'Both modes use HTTP caching and revalidation. Backend searches and summed preparation durations include tagged filtered requests for which SQL and representation preparation finished, even if the browser canceled them. Summed elapsed duration is not CPU time.'
        : 'Client warm results reuse the in-memory catalog; server warm results use ordinary HTTP caching and revalidation.',
      '', '| Scenario | Metric | Samples | Median | p75 | Min | Max |', '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
      ...rows, '', '## Coverage', '', ...coverage, '',
    ].join('\n'));
    return;
  }
  if (environment.cacheBenchmark) {
    const rows = [];
    const coverage = [];
    const fields = [
      ['Ready frame (ms)', 'readyMs'],
      ['Transfer bytes', 'transferBytes'],
      ...(environment.httpCompression ? [['Encoded body bytes', 'encodedBodyBytes'], ['Decoded body bytes', 'decodedBodyBytes']] : []),
      ['Fixture transfer bytes', 'fixtureTransferBytes'],
      ...(environment.dataSource ? [
        ['API transfer bytes', 'dataTransferBytes'],
        ['Primary API TTFB (ms)', 'dataTtfbMs'],
        ['Primary API response (ms)', 'dataResponseMs'],
        ['Primary server work (ms)', 'dataServerMs'],
      ] : []),
      ['JS/CSS transfer bytes', 'jsCssTransferBytes'],
      ['Resources', 'resourceCount'],
      ['Cache hits (zero transfer)', 'cacheHits'],
      ['HTTP 304 responses', 'notModified'],
    ];
    for (const file of (await readdir(`${directory}/cache`)).filter(name => name.endsWith('.json')).sort()) {
      const { route, repetitions, repetitionsPerScenario, networkConditions } = await read(`cache/${file}`);
      coverage.push(`- ${route}: ${repetitions.filter(run => run.cold && run.warm && !run.error).length}/${repetitionsPerScenario} complete pairs. Network: ${JSON.stringify(networkConditions)}.`);
      for (const state of ['cold', 'warm']) {
        for (const phase of ['initial', 'fullCatalog']) {
          if (phase === 'fullCatalog' && route !== 'products') continue;
          const scenario = `${route}${phase === 'fullCatalog' ? '-full-catalog' : ''}-${state}`;
          for (const [label, key] of fields) {
            rows.push(row(scenario, label, repetitions.map(run => run[state]?.[phase]?.[key])));
          }
        }
      }
    }
    await writeFile(`${directory}/summary.md`, [
      '# HTTP cache measurement summary', '',
      ...Object.entries(environment).map(([key, value]) => `- ${key}: ${value}`), '',
      'Cold and warm use two new documents in one fresh browser context per pair. Initial readiness is relative to navigation start; full catalog readiness is relative to the load-more pointer event.',
      'Transfer bytes include same-origin Resource Timing entries completed by the ready frame. Cache hits have zero transfer and a nonzero decoded body. HTTP 304 counts use CDP wire status.',
      '', '| Scenario | Metric | Samples | Median | p75 | Min | Max |',
      '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
      ...rows, '', '## Coverage', '', ...coverage, '',
    ].join('\n'));
    return;
  }
  const lighthouse = new Map();
  const lighthouseFiles = environment.interactionOnly ? [] : await readdir(`${directory}/lighthouse`);
  for (const file of lighthouseFiles.filter(name => name.endsWith('.json')).sort()) {
    const scenario = file.replace(/-\d+\.json$/, '');
    const sample = await read(`lighthouse/${file}`);
    const report = sample.report ?? sample;
    const reports = lighthouse.get(scenario) ?? [];
    reports.push(report);
    lighthouse.set(scenario, reports);
  }
  const rows = [];
  const selectors = [];
  const settings = new Set();
  for (const [scenario, reports] of lighthouse) {
    rows.push(row(scenario, 'Lighthouse performance (0-100)',
      reports.map(report => (report.performanceScore ?? report.categories?.performance?.score) * 100)));
    for (const audit of lighthouseAudits) {
      rows.push(row(scenario, audit, reports.map(report => report.audits[audit]?.numericValue)));
    }
    const selectorCounts = new Map();
    for (const report of reports) {
      const selector = report.lcpElementSelector ?? lcpSelector(report) ?? 'Unavailable';
      selectorCounts.set(selector, (selectorCounts.get(selector) ?? 0) + 1);
      const { formFactor, screenEmulation, throttlingMethod, throttling, disableStorageReset } = report.configSettings;
      settings.add(JSON.stringify({ lighthouseVersion: report.lighthouseVersion, formFactor,
        screenEmulation, throttlingMethod, throttling, disableStorageReset }, null, 2));
    }
    for (const [selector, count] of selectorCounts) {
      selectors.push(`- ${scenario} (${count}/${reports.length}) — \`${selector}\``);
    }
  }
  const coverage = [];
  const interactionRows = [];
  const interactionSummaryRows = [];
  const eventRows = [];
  for (const file of (await readdir(`${directory}/interactions`)).filter(name => name.endsWith('.json')).sort()) {
    const { repetitions, repetitionsPerScenario } = await read(`interactions/${file}`);
    const scenario = file.slice(0, -5);
    const completed = repetitions.filter(run => Number.isFinite(run.durationMs));
    const observed = completed.filter(run => run.events?.length > 0).length;
    coverage.push(`- ${scenario}: ${completed.length}/${repetitionsPerScenario ?? repetitions.length} completed, ${observed} with Event Timing entries.`);
    rows.push(row(scenario, 'Benchmark target to ready frame (ms)', completed.map(run => run.durationMs)));
    if (!repetitionsPerScenario) continue;
    const largestEventDurations = completed.map(run => Math.max(...run.events
      .filter(event => event.interactionId > 0).map(event => event.totalDurationMs)));
    interactionRows.push(row(scenario, 'Slowest observed interaction (ms)', largestEventDurations));
    interactionSummaryRows.push(`| ${scenario} | ${rangeSummary(largestEventDurations)} | ${rangeSummary(completed.map(run => run.blockingMs))} | ${rangeSummary(completed.map(run => run.longTaskCount))} |`);
    rows.push(row(scenario, 'Long task count', completed.map(run => run.longTaskCount)));
    rows.push(row(scenario, 'Action-window blocking (ms)', completed.map(run => run.blockingMs)));
    if (repetitions.some(run => run.dataResource)) {
      for (const [label, key] of [
        ['Data resource transfer bytes', 'transferSize'],
        ['Data resource encoded bytes', 'encodedBodySize'],
        ['Data resource decoded bytes', 'decodedBodySize'],
        ['Data resource duration (ms)', 'duration'],
      ]) {
        rows.push(row(scenario, label, completed.map(run => run.dataResource?.[key])));
      }
      rows.push(row(scenario, 'Response end to ready frame (ms)', completed.map(run => run.responseEndToReadyMs)));
    }
    const eventNames = new Set(completed.flatMap(run => run.events.map(event => event.name)));
    for (const name of [...eventNames].sort()) {
      for (const [label, key] of [
        ['Input delay', 'inputDelayMs'], ['Processing', 'processingMs'],
        ['Presentation delay', 'presentationDelayMs'], ['Duration', 'totalDurationMs'],
      ]) {
        const samples = completed.map(run => Math.max(...run.events.filter(event => event.name === name)
          .map(event => event[key])));
        eventRows.push(row(scenario, `${name} ${label.toLowerCase()} (ms)`, samples));
      }
    }
  }
  for (const { chunk, rawBytes, gzipBytes } of chunks) {
    rows.push(row(chunk, 'Raw bytes', [rawBytes]), row(chunk, 'Gzip bytes', [gzipBytes]));
  }

  await writeFile(`${directory}/summary.md`, [
    '# Measurement summary', '',
    ...Object.entries(environment).map(([key, value]) => `- ${key}: ${value}`), '',
    'Lighthouse timing audits are in milliseconds. Total byte weight is in bytes, DOM size is an element count, and CLS is unitless.',
    'Simulated Lighthouse throttling is near-deterministic under comparable conditions.',
    'p75 uses nearest rank. Event rows use the largest observed value per event name and metric in each repetition. Missing entries do not count as zero.', '',
    'Benchmark target-to-frame timing ends at the timestamp captured inside the next animation-frame callback after the readiness selector matches. This callback timestamp is recorded before the browser paints that frame. For search and category, readiness validates the product-count text, not visible product-row identity.', '',
    '## Interaction comparison', '',
    'Each repetition contributes the maximum observed duration among entries with a nonzero interactionId. This lab metric is not field INP.', '',
    '| Scenario | Largest Event Timing duration (ms), median (min–max) | Action-window blocking (ms), median (min–max) | Long-task count, median (min–max) |',
    '| --- | ---: | ---: | ---: |',
    ...interactionSummaryRows, '',
    '| Scenario | Metric | Samples | Median | p75 | Min | Max |',
    '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
    ...interactionRows, '',
    '| Scenario | Metric | Samples | Median | p75 | Min | Max |',
    '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
    ...rows.filter(Boolean), '',
    '## Interaction coverage', '', ...coverage, '',
    ...eventRows.length ? [
      '<details>', '<summary>Per-event diagnostics</summary>', '',
      '| Scenario | Metric | Samples | Median | p75 | Min | Max |',
      '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
      ...eventRows, '', '</details>', '',
    ] : [],
    '## LCP element selectors', '', ...selectors, '',
    '## Lighthouse configuration', '',
    ...[...settings].flatMap(setting => ['```json', setting, '```', '']),
  ].join('\n'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: pnpm summary results/<index>-<label>-<short-sha>');
  await summarize(process.argv[2]);
}

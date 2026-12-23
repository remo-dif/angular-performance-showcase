import { execFileSync, spawn } from 'node:child_process';
import { appendFile, mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { availableParallelism, cpus, platform, release, arch } from 'node:os';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';
import { createServer } from 'node:net';
import { randomInt } from 'node:crypto';
import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { buildDirectory, serve } from './serve.mjs';
import { readBrotliManifest } from './http-compression.mjs';
import { bundleReport } from './analyze.mjs';
import { lighthouseAudits, lcpSelector, summarize } from './summary.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const gitSha = git('rev-parse', 'HEAD');
const { values: { label, interaction, trace, cache, search, pagination, 'orders-grid': ordersGrid, 'search-debounce': searchDebounce, compression, 'brotli-quality': brotliQuality, 'data-source': dataSource } } = parseArgs({ options: {
  label: { type: 'string', default: 'baseline' },
  interaction: { type: 'string' },
  trace: { type: 'boolean', default: false },
  cache: { type: 'boolean', default: false },
  search: { type: 'boolean', default: false },
  pagination: { type: 'boolean', default: false },
  'orders-grid': { type: 'boolean', default: false },
  'search-debounce': { type: 'boolean', default: false },
  compression: { type: 'string' },
  'brotli-quality': { type: 'string' },
  'data-source': { type: 'string', default: 'api' },
} });
if (!['api', 'fixtures'].includes(dataSource)) throw new Error('Use --data-source api or fixtures.');
if (compression && (!(cache || search || pagination || ordersGrid) || !['identity', 'gzip', 'br'].includes(compression))) {
  throw new Error('Use --compression identity, gzip or br with --cache, --search, --pagination or --orders-grid.');
}
if (brotliQuality && (!(cache || search || pagination || ordersGrid) || compression !== 'br' || !['6', '11'].includes(brotliQuality))) {
  throw new Error('Use --brotli-quality 6 or 11 with --cache, --search, --pagination or --orders-grid and --compression br.');
}
if (ordersGrid && (cache || search || pagination || interaction || trace || dataSource !== 'api')) {
  throw new Error('Use --orders-grid by itself with the live API.');
}
if (pagination && (cache || search || interaction || trace || dataSource !== 'api')) {
  throw new Error('Use --pagination by itself with the live API.');
}
if (searchDebounce && !search) throw new Error('Use --search-debounce with --search.');
if (search && (cache || interaction || trace || dataSource !== 'api')) {
  throw new Error('Use --search by itself with the live API.');
}
if (cache && (interaction || trace)) {
  throw new Error('Use --cache by itself for cold/warm navigation measurements.');
}
if (trace && !interaction) {
  throw new Error('Use --trace with one --interaction scenario.');
}
if (interaction && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(interaction)) {
  throw new Error('Use an exact lowercase interaction scenario name.');
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(label)) {
  throw new Error('Use a lowercase, hyphen-separated measurement label.');
}
if (git('status', '--porcelain', '--', '.', ':(exclude)results')) {
  throw new Error('Commit the measured source before running benchmarks.');
}

function command(...args) {
  const [file, ...parameters] = process.platform === 'win32'
    ? ['cmd.exe', '/d', '/c', 'pnpm.cmd', ...args]
    : ['pnpm', ...args];
  return new Promise((resolve, reject) => {
    const child = spawn(file, parameters, { stdio: 'inherit' });
    child.once('error', reject);
    child.once('exit', (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error(`pnpm ${args.join(' ')} exited with ${signal ?? code}`));
    });
  });
}

// Node's fetch rejects some low ports (including 5061), even on loopback.
async function availableDebugPort() {
  for (let attempt = 0; attempt < 10; attempt++) {
    const port = randomInt(49152, 65536);
    const probe = createServer();
    try {
      await new Promise((resolve, reject) => {
        probe.once('error', reject);
        probe.listen(port, '127.0.0.1', resolve);
      });
      await new Promise(resolve => probe.close(resolve));
      return port;
    } catch (error) {
      if (error.code !== 'EADDRINUSE' && error.code !== 'EACCES') throw error;
    }
  }
  throw new Error('No available high debugging port');
}

const chromePath = process.env.CHROME_PATH || chromium.executablePath();
const browser = await chromium.launch({ executablePath: chromePath });
const environment = {
  gitSha,
  date: new Date().toISOString(),
  node: process.version,
  chrome: browser.version(),
  os: `${platform()} ${release()} ${arch()}`,
  cpu: cpus()[0]?.model,
  cpuCount: cpus().length,
  availableParallelism: availableParallelism(),
  interactionCpuThrottlingRate: 4,
  ...(interaction ? { interactionOnly: interaction } : {}),
  ...(trace ? { performanceTracing: true } : {}),
  ...(cache ? { cacheBenchmark: true } : {}),
  ...(search ? { productSearchBenchmark: true } : {}),
  ...(pagination ? { productPaginationBenchmark: true } : {}),
  ...(ordersGrid ? { ordersGridBenchmark: true } : {}),
  ...(searchDebounce ? { productSearchDebounceBenchmark: true, searchDebounceMs: 150 } : {}),
  httpCompression: compression ?? 'auto',
  dataSource,
  apiBrotliQuality: dataSource === 'api' ? 6 : undefined,
};
await browser.close();

const buildStarted = performance.now();
if (brotliQuality) process.env.BROTLI_QUALITY = brotliQuality;
await command('build:prod');
const buildMs = performance.now() - buildStarted;
const brotliManifest = await readBrotliManifest(resolve(buildDirectory, 'browser'));
if (!brotliManifest || (brotliQuality && brotliManifest.quality !== Number(brotliQuality))) {
  throw new Error('Production build did not generate the requested Brotli artifacts.');
}
const brotliEntries = Object.values(brotliManifest.files);
Object.assign(environment, {
  buildMs, brotliQuality: brotliManifest.quality,
  brotliPreparationMs: brotliManifest.preparationMs,
  brotliOriginalBytes: brotliEntries.reduce((total, file) => total + file.originalBytes, 0),
  brotliEncodedBytes: brotliEntries.reduce((total, file) => total + (file.brotliBytes ?? file.originalBytes), 0),
});
await mkdir('results', { recursive: true });
const entries = await readdir('results', { withFileTypes: true });
const indices = entries.filter(entry => entry.isDirectory())
  .map(entry => entry.name.match(/^(\d+)-/)).filter(Boolean).map(match => Number(match[1]));
const index = String(Math.max(-1, ...indices) + 1).padStart(2, '0');
const name = `${index}-${label}-${gitSha.slice(0, 7)}`;
const output = `results/${name}`;
const archives = `.lighthouse-reports/${name}`;
await mkdir(output);
await mkdir(archives, { recursive: true });
const traceOutput = trace ? `${archives}/performance` : '';
if (trace) await mkdir(traceOutput, { recursive: true });
if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `results=${output}\n`);
console.log(`Recording measurements in ${output}`);
for (const directory of ordersGrid ? ['orders-grid'] : pagination ? ['pagination'] : search ? ['search'] : cache ? ['cache'] : ['lighthouse', 'interactions']) {
  await mkdir(`${output}/${directory}`, { recursive: true });
}
const save = (path, data) => writeFile(`${output}/${path}`, JSON.stringify(data, null, 2) + '\n');
const preparationStarted = performance.now();
const productSearchObservations = [];
const { server, url, brotliStats } = await serve(0, {
  compression, dataSource,
  observeProductSearch: searchDebounce ? observation => productSearchObservations.push(observation) : undefined,
});
try {
  environment.serverPreparationMs = performance.now() - preparationStarted;
  environment.brotliBuildHits = brotliStats.buildHits;
  environment.brotliRuntimeFallbacks = brotliStats.runtimeFallbacks;
  if (brotliStats.quality !== brotliManifest.quality || brotliStats.runtimeFallbacks ||
      brotliStats.buildHits !== brotliEntries.length) {
    throw new Error('The preview did not consume the complete build-time Brotli manifest.');
  }
  await save('brotli.json', { environment, ...brotliManifest });
  await save('bundle.json', { environment, chunks: await bundleReport() });
  Object.assign(process.env, {
    BENCHMARK_URL: url,
    BENCHMARK_OUTPUT: output,
    BENCHMARK_TRACE_OUTPUT: traceOutput,
    BENCHMARK_CACHE: cache ? '1' : '',
    BENCHMARK_SEARCH: search ? '1' : '',
    BENCHMARK_PAGINATION: pagination ? '1' : '',
    BENCHMARK_ORDERS_GRID: ordersGrid ? '1' : '',
    BENCHMARK_ENVIRONMENT: JSON.stringify(environment),
    CHROME_PATH: chromePath,
  });
  try {
    await command('exec', 'playwright', 'test', '--config', 'playwright.measure.config.ts',
      ...(interaction ? ['--grep', `measures ${interaction}$`] : []));
  } finally {
    if (searchDebounce) await save('api-observations.json', { environment, observations: productSearchObservations });
  }

  const profileRoot = resolve('.lighthouseci', 'profiles');
  await mkdir(profileRoot, { recursive: true });
  for (const scenario of interaction || cache || search || pagination || ordersGrid ? [] : ['dashboard', 'products', 'analytics']) {
    for (let run = 1; run <= 7; run++) {
      console.log(`Lighthouse ${scenario} ${run}/7`);
      const userDataDir = await mkdtemp(resolve(profileRoot, 'chrome-'));
      const chrome = await launch({
        chromePath,
        userDataDir,
        port: await availableDebugPort(),
        chromeFlags: ['--headless=new', '--disable-background-networking'],
      });
      try {
        const result = await lighthouse(`${url}/${scenario}`, {
          port: chrome.port,
          logLevel: 'error',
          onlyCategories: ['performance'],
          formFactor: 'mobile',
          throttlingMethod: 'simulate',
          disableStorageReset: false,
        });
        if (!result || result.lhr.runtimeError) {
          throw new Error(result?.lhr.runtimeError?.message ?? 'Lighthouse returned no report');
        }
        const { lhr } = result;
        const audits = Object.fromEntries(lighthouseAudits.flatMap(id => {
          const audit = lhr.audits[id];
          return audit ? [[id, {
            numericValue: audit.numericValue,
            numericUnit: audit.numericUnit,
            score: audit.score,
            warnings: audit.warnings,
          }]] : [];
        }));
        const filename = `${scenario}-${run}.json`;
        await writeFile(`${archives}/${filename}.gz`, gzipSync(JSON.stringify({ environment, report: lhr })));
        await save(`lighthouse/${filename}`, {
          environment, scenario, run,
          lighthouseVersion: lhr.lighthouseVersion,
          fetchTime: lhr.fetchTime,
          configSettings: lhr.configSettings,
          performanceScore: lhr.categories.performance.score,
          lcpElementSelector: lcpSelector(lhr),
          runWarnings: lhr.runWarnings,
          audits,
        });
      } finally {
        await chrome.kill();
        await rm(userDataDir, { recursive: true, force: true, maxRetries: 2 }).catch(error => {
          console.warn(`Could not remove the temporary Chrome profile: ${error.code}`);
        });
      }
    }
  }
  await summarize(output);
} finally {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
}

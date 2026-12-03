import { execFileSync, spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { availableParallelism, cpus, platform, release, arch } from 'node:os';
import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { serve } from './serve.mjs';
import { bundleReport } from './analyze.mjs';
import { summarize } from './summary.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const gitSha = git('rev-parse', 'HEAD');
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
};
await browser.close();

await command('build:prod');
const output = `results/${gitSha}`;
for (const directory of ['lighthouse', 'interactions']) {
  await mkdir(`${output}/${directory}`, { recursive: true });
}
const save = (path, data) => writeFile(`${output}/${path}`, JSON.stringify(data, null, 2) + '\n');
await save('bundle.json', { environment, chunks: await bundleReport() });

const { server, url } = await serve();
try {
  Object.assign(process.env, {
    BENCHMARK_URL: url,
    BENCHMARK_OUTPUT: output,
    BENCHMARK_ENVIRONMENT: JSON.stringify(environment),
    CHROME_PATH: chromePath,
  });
  await command('exec', 'playwright', 'test', '--config', 'playwright.measure.config.ts');

  const profileRoot = resolve('.lighthouseci', 'profiles');
  await mkdir(profileRoot, { recursive: true });
  for (const scenario of ['dashboard', 'products', 'analytics']) {
    for (let run = 1; run <= 7; run++) {
      console.log(`Lighthouse ${scenario} ${run}/7`);
      const userDataDir = await mkdtemp(resolve(profileRoot, 'chrome-'));
      const chrome = await launch({
        chromePath,
        userDataDir,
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
        await save(`lighthouse/${scenario}-${run}.json`, { environment, report: result.lhr });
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

import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';

const require = createRequire(import.meta.url);
const cli = resolve(dirname(require.resolve('@lhci/cli/package.json')), 'src/cli.js');
const profileRoot = resolve('.lighthouseci', 'profiles');
await mkdir(profileRoot, { recursive: true });
const userDataDir = await mkdtemp(resolve(profileRoot, 'lhci-'));
const chrome = await launch({
  chromePath: process.env.CHROME_PATH || chromium.executablePath(),
  chromeFlags: ['--headless=new', '--disable-background-networking'],
  userDataDir,
});

try {
  const args = ['collect', ...process.argv.slice(2), `--settings.port=${chrome.port}`];
  process.exitCode = await new Promise((resolveExit, reject) => {
    const child = spawn(process.execPath, [cli, ...args], { stdio: 'inherit' });
    child.once('error', reject);
    child.once('exit', code => resolveExit(code ?? 1));
  });
} finally {
  await chrome.kill();
  await rm(userDataDir, { recursive: true, force: true, maxRetries: 2 }).catch(error => {
    console.warn(`Could not remove the temporary Chrome profile: ${error.code}`);
  });
}

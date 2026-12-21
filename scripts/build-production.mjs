import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { prepareBrotli } from './http-compression.mjs';
import { buildDirectory } from './serve.mjs';

const quality = Number(process.env.BROTLI_QUALITY ?? 11);
if (![6, 11].includes(quality)) throw new Error('BROTLI_QUALITY must be 6 or 11');
execFileSync(process.execPath, ['node_modules/@angular/cli/bin/ng.js', 'build',
  '--configuration', 'production', ...process.argv.slice(2)], { stdio: 'inherit' });
const manifest = await prepareBrotli(resolve(buildDirectory, 'browser'), quality);
console.log(`Brotli quality ${quality}: ${Object.keys(manifest.files).length} eligible files in ${manifest.preparationMs.toFixed(2)} ms`);

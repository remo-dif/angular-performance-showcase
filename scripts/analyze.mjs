import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { gzipSync } from 'node:zlib';
import { buildDirectory } from './serve.mjs';

export async function bundleReport() {
  const index = await readFile(`${buildDirectory}/browser/index.html`, 'utf8');
  const chunks = new Set(
    [...index.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(([, path]) => basename(path)),
  );
  return Promise.all([...chunks].sort().map(async chunk => {
    const bytes = await readFile(`${buildDirectory}/browser/${chunk}`);
    return { chunk, rawBytes: bytes.length, gzipBytes: gzipSync(bytes, { level: 9 }).length };
  }));
}

if (process.argv[1]?.endsWith('analyze.mjs')) {
  const stats = JSON.parse(await readFile(`${buildDirectory}/stats.json`, 'utf8'));
  console.table(await bundleReport());
  for (const [chunk, { inputs }] of Object.entries(stats.outputs)) {
    if (!/\.[cm]?js$/.test(chunk)) continue;
    const largest = Object.entries(inputs).sort((a, b) => b[1].bytesInOutput - a[1].bytesInOutput);
    console.log(chunk, largest.slice(0, 5).map(([name, value]) => `\n  ${value.bytesInOutput} B  ${name}`).join(''));
  }
}

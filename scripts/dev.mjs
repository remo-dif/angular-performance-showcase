import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, rm, rmdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createApi } from './api.mjs';

const api = await createApi({ directory: resolve('generated') });
const backend = createServer(async (request, response) => {
  try {
    if (!await api.handle(request, response)) response.writeHead(404).end();
  } catch (error) {
    console.error(error);
    if (response.headersSent) response.destroy(error);
    else response.writeHead(500, { 'Cache-Control': 'no-store' }).end();
  }
});
backend.once('close', api.close);
await new Promise((resolve, reject) => {
  backend.once('error', reject);
  backend.listen(0, '127.0.0.1', resolve);
});

const temporary = await mkdtemp(join(tmpdir(), 'showcase-proxy-'));
const proxy = join(temporary, 'proxy.json');
try {
  await writeFile(proxy, JSON.stringify({
    '/api/**': { target: `http://127.0.0.1:${backend.address().port}`, secure: false },
  }));
  const child = spawn(process.execPath, ['node_modules/@angular/cli/bin/ng.js',
    'serve', '--proxy-config', proxy, ...process.argv.slice(2)], { stdio: 'inherit' });
  const stop = () => child.kill();
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  try {
    process.exitCode = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('exit', code => resolve(code ?? 0));
    });
  } finally {
    process.removeListener('SIGINT', stop);
    process.removeListener('SIGTERM', stop);
  }
} finally {
  await new Promise(resolve => backend.close(resolve));
  await rm(proxy, { force: true });
  await rmdir(temporary);
}

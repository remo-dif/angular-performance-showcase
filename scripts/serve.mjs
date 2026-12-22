import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { readFile, stat } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import sirv from 'sirv';
import { contentEtag, createCompressionStore, matchesEtag, negotiateEncoding, sendText } from './http-compression.mjs';
import { createApi } from './api.mjs';

export const buildDirectory = 'dist/angular-performance-showcase';

const immutableAsset = /^\/(?:main|chunk|styles|polyfills)-[A-Za-z0-9_-]{8}\.(?:js|css)$/;
const fixtureCacheControl = 'public, no-cache';

function fixtureFile(pathname, fixtureDirectory) {
  if (!pathname.startsWith('/fixtures/')) return undefined;
  const file = resolve(fixtureDirectory, pathname.slice('/fixtures/'.length));
  const local = relative(fixtureDirectory, file);
  if (!local || local === '..' || local.startsWith(`..${sep}`) || isAbsolute(local)) {
    return undefined;
  }
  return file;
}

async function validatorFor(file, validators) {
  try {
    const stats = await stat(file, { bigint: true });
    if (!stats.isFile()) return undefined;
    const version = `${stats.ino}:${stats.size}:${stats.mtimeNs}:${stats.ctimeNs}`;
    const cached = validators.get(file);
    if (cached?.version === version) return cached;
    const etag = contentEtag(await readFile(file));
    const validator = { version, etag, lastModified: new Date(Number(stats.mtimeMs)).toUTCString() };
    validators.set(file, validator);
    return validator;
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return undefined;
    throw error;
  }
}

function cacheControlFor(pathname) {
  if (immutableAsset.test(pathname)) return 'public, max-age=31536000, immutable';
  if (pathname.startsWith('/fixtures/')) return fixtureCacheControl;
  return 'no-store';
}

export async function serve(port = 0, { compression = 'auto', dataSource = 'api', observeProductSearch } = {}) {
  const browserDirectory = resolve(buildDirectory, 'browser');
  const fixtureDirectory = resolve(browserDirectory, 'fixtures');
  const validators = new Map();
  const compressedText = await createCompressionStore(browserDirectory);
  const api = await createApi({ directory: fixtureDirectory, dataSource, lookupFixture: compressedText, compression, observeProductSearch });
  const assets = sirv(browserDirectory, {
    single: true,
    dev: true,
    setHeaders(response, pathname) {
      if (immutableAsset.test(pathname)) {
        response.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    },
  });
  const server = createServer(async (request, response) => {
    try {
      if (await api.handle(request, response)) return;
      if (request.method === 'GET' || request.method === 'HEAD') {
        // Match sirv's decoded pathname, excluding the query string.
        let pathname = request.url.split('?')[0];
        try { pathname = decodeURI(pathname); } catch { /* malformed URI */ }
        const text = await compressedText(pathname);
        if (text && !request.headers.range) {
          const cacheControl = text.contentType.startsWith('text/html') ? 'no-store' : cacheControlFor(pathname);
          sendText(request, response, text, { compression, cacheControl });
          return;
        }
        // Keep byte ranges on the original representation and preserve sirv's
        // existing serving behavior for images and other binary resources.
        if (text) response.setHeader('Vary', 'Accept-Encoding');
        if (!negotiateEncoding(request.headers['accept-encoding'], ['identity'])) {
          response.writeHead(406, { 'Cache-Control': 'no-store', Vary: 'Accept-Encoding' }).end();
          return;
        }
        const file = fixtureFile(pathname, fixtureDirectory);
        const validator = file && await validatorFor(file, validators);
        if (validator) {
          response.setHeader('Cache-Control', fixtureCacheControl);
          response.setHeader('ETag', validator.etag);
          response.setHeader('Last-Modified', validator.lastModified);
          if (matchesEtag(request.headers['if-none-match'], validator.etag)) {
            response.writeHead(304).end();
            return;
          }
        }
      }
      assets(request, response, () => {
        response.writeHead(404, { 'Cache-Control': 'no-store' }).end('Not found');
      });
    } catch (error) {
      if (response.headersSent) response.destroy(error);
      else {
        response.removeHeader('ETag');
        response.removeHeader('Last-Modified');
        response.writeHead(500, { 'Cache-Control': 'no-store' }).end('Could not serve asset');
      }
    }
  });
  server.once('close', api.close);
  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(port, '127.0.0.1', resolve);
    });
  } catch (error) {
    api.close();
    throw error;
  }
  return { server, url: `http://127.0.0.1:${server.address().port}`, brotliStats: compressedText.stats };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { url } = await serve(4300, { dataSource: process.env.DATA_SOURCE ?? 'api' });
  console.log(`Preview listening at ${url}`);
}

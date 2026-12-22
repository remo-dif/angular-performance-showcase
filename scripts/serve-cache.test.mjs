import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { request } from 'node:http';
import { brotliDecompressSync, gunzipSync } from 'node:zlib';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { test } from 'node:test';
import { buildDirectory, serve } from './serve.mjs';
import { createCompressionStore, prepareBrotli, readBrotliManifest } from './http-compression.mjs';

test('production preview caches versioned bundles and revalidates mutable fixtures', async () => {
  const directory = join(buildDirectory, 'browser');
  const bundle = (await readdir(directory)).find(name => /^main-[A-Za-z0-9_-]{8}\.js$/.test(name));
  assert.ok(bundle, 'Build the production app first');
  const fixture = `cache-test-${randomUUID()}.json`;
  const fixturePath = join(directory, 'fixtures', fixture);
  const { server, url } = await serve();
  try {
    await writeFile(fixturePath, '{"value":1}', { flag: 'wx' });
    const asset = await fetch(`${url}/${bundle}`);
    assert.equal(asset.status, 200);
    assert.equal(asset.headers.get('cache-control'), 'public, max-age=31536000, immutable');
    await asset.arrayBuffer();

    for (const route of ['/dashboard', '/index.html']) {
      const html = await fetch(url + route);
      assert.equal(html.status, 200);
      assert.equal(html.headers.get('cache-control'), 'no-store');
      assert.match(await html.text(), /<app-root>/);
    }

    const fixtureUrl = `${url}/fixtures/${fixture}`;
    const initial = await fetch(fixtureUrl);
    const etag = initial.headers.get('etag');
    assert.equal(initial.status, 200);
    assert.equal(initial.headers.get('cache-control'), 'public, no-cache');
    assert.match(etag, /^"[a-f0-9]{64}"$/);
    assert.deepEqual(await initial.json(), { value: 1 });

    const validation = await fetch(fixtureUrl, { headers: { 'If-None-Match': `"old", W/${etag}` } });
    assert.equal(validation.status, 304);
    assert.equal(validation.headers.get('etag'), etag);
    assert.equal(validation.headers.get('cache-control'), 'public, no-cache');
    assert.equal(await validation.text(), '');

    const head = await fetch(fixtureUrl, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(head.headers.get('etag'), etag);
    assert.equal(await head.text(), '');

    // Same-size replacement must produce a new content validator on the same server.
    await writeFile(fixturePath, '{"value":2}');
    const changed = await fetch(fixtureUrl, { headers: { 'If-None-Match': etag } });
    assert.equal(changed.status, 200);
    assert.notEqual(changed.headers.get('etag'), etag);
    assert.deepEqual(await changed.json(), { value: 2 });

    const missing = await fetch(`${url}/fixtures/${fixture}.missing.json`);
    assert.equal(missing.status, 404);
    assert.equal(missing.headers.get('cache-control'), 'no-store');
    assert.equal(missing.headers.get('etag'), null);
    await missing.text();
  } finally {
    await rm(fixturePath, { force: true });
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});

function wireRequest(url, headers = {}, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = request(url, { method, headers }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('error', reject);
      response.on('end', () => resolve({
        status: response.statusCode,
        headers: response.headers,
        body: Buffer.concat(chunks),
      }));
    });
    req.on('error', reject);
    req.end();
  });
}

test('negotiates Brotli and Gzip with representation-specific validators', async () => {
  const directory = join(buildDirectory, 'browser');
  const fixture = `compression-test-${randomUUID()}.json`;
  const fixturePath = join(directory, 'fixtures', fixture);
  const payload = JSON.stringify(Array.from({ length: 2000 }, (_, index) => ({ index, name: 'repeated text' })));
  await writeFile(fixturePath, payload, { flag: 'wx' });
  let server;
  try {
    const preview = await serve();
    server = preview.server;
    const url = `${preview.url}/fixtures/${fixture}`;
    const identity = await wireRequest(url, { 'Accept-Encoding': 'identity' });
    const gz = await wireRequest(url, { 'Accept-Encoding': 'br;q=0, gzip' });
    const br = await wireRequest(url, { 'Accept-Encoding': 'gzip;q=0.8, br' });
    const automatic = await wireRequest(url, { 'Accept-Encoding': 'gzip, br' });
    assert.equal(automatic.headers['content-encoding'], 'br');
    assert.equal(automatic.headers.etag, br.headers.etag);

    for (const [result, encoding, decode] of [
      [identity, undefined, bytes => bytes],
      [gz, 'gzip', gunzipSync],
      [br, 'br', brotliDecompressSync],
    ]) {
      assert.equal(result.status, 200);
      assert.equal(result.headers['content-encoding'], encoding);
      assert.equal(result.headers.vary, 'Accept-Encoding');
      assert.equal(result.headers['cache-control'], 'public, no-cache');
      assert.equal(Number(result.headers['content-length']), result.body.length);
      assert.deepEqual(decode(result.body), Buffer.from(payload));
    }
    assert.ok(gz.body.length < identity.body.length);
    assert.ok(br.body.length < identity.body.length);
    assert.equal(new Set([identity.headers.etag, gz.headers.etag, br.headers.etag]).size, 3);

    const reuse = await wireRequest(url, { 'Accept-Encoding': 'br', 'If-None-Match': br.headers.etag });
    assert.equal(reuse.status, 304);
    assert.equal(reuse.headers.vary, 'Accept-Encoding');
    assert.equal(reuse.headers['cache-control'], 'public, no-cache');
    assert.equal(reuse.headers.etag, br.headers.etag);
    assert.equal(reuse.body.length, 0);
    const differentEncoding = await wireRequest(url, { 'Accept-Encoding': 'gzip', 'If-None-Match': br.headers.etag });
    assert.equal(differentEncoding.status, 200);
    assert.equal(differentEncoding.headers.etag, gz.headers.etag);

    const preferredIdentity = await wireRequest(url, { 'Accept-Encoding': 'br;q=0.5, identity;q=1' });
    assert.equal(preferredIdentity.headers['content-encoding'], undefined);
    const unacceptable = await wireRequest(url, { 'Accept-Encoding': 'br;q=0, gzip;q=0, identity;q=0' });
    assert.equal(unacceptable.status, 406);
    const head = await wireRequest(url, { 'Accept-Encoding': 'br' }, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(head.headers['content-encoding'], 'br');
    assert.equal(head.headers['content-length'], br.headers['content-length']);
    assert.equal(head.body.length, 0);

    const range = await wireRequest(url, { 'Accept-Encoding': 'br, gzip', Range: 'bytes=0-9' });
    assert.equal(range.status, 206);
    assert.equal(range.headers['content-encoding'], undefined);
    assert.deepEqual(range.body, Buffer.from(payload.slice(0, 10)));

    const changedPayload = payload.replaceAll('repeated text', 'updated value');
    assert.equal(changedPayload.length, payload.length);
    await writeFile(fixturePath, changedPayload);
    const changed = await wireRequest(url, { 'Accept-Encoding': 'br', 'If-None-Match': br.headers.etag });
    assert.equal(changed.status, 200);
    assert.notEqual(changed.headers.etag, br.headers.etag);
    assert.equal(brotliDecompressSync(changed.body).toString(), changedPayload);

    const bundle = (await readdir(directory)).find(name => /^main-[A-Za-z0-9_-]{8}\.js$/.test(name));
    const compressedBundle = await wireRequest(`${preview.url}/${bundle}`, { 'Accept-Encoding': 'br' });
    assert.equal(compressedBundle.headers['cache-control'], 'public, max-age=31536000, immutable');
    assert.equal(compressedBundle.headers['content-encoding'], 'br');
    assert.deepEqual(brotliDecompressSync(compressedBundle.body), await readFile(join(directory, bundle)));
    const manifest = await readBrotliManifest(resolve(directory));
    assert.ok(manifest, 'Run pnpm build:prod to generate Brotli artifacts');
    assert.equal(compressedBundle.headers.etag, undefined, 'Hashed bundles keep their existing cache policy');
    assert.deepEqual(compressedBundle.body, await readFile(join(buildDirectory, 'brotli', bundle + '.br')));
    assert.equal(preview.brotliStats.quality, manifest.quality);

    const html = await wireRequest(`${preview.url}/analytics`, { 'Accept-Encoding': 'gzip' });
    assert.equal(html.headers['cache-control'], 'no-store');
    assert.equal(html.headers['content-encoding'], 'gzip');
    assert.match(gunzipSync(html.body).toString(), /<app-root>/);

    const imageName = (await readdir(join(directory, 'fixtures'))).find(name => /\.webp$/.test(name));
    const image = await wireRequest(`${preview.url}/fixtures/${imageName}`, { 'Accept-Encoding': 'br, gzip' });
    assert.equal(image.headers['content-encoding'], undefined);
    assert.deepEqual(image.body, await readFile(join(directory, 'fixtures', imageName)));
  } finally {
    await rm(fixturePath, { force: true });
    if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});

test('uses build-time Brotli bytes and safely falls back for missing, corrupt or changed assets', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'showcase-brotli-'));
  const browser = join(directory, 'browser');
  const fixture = join(browser, 'data.json');
  const sidecar = join(directory, 'brotli', 'data.json.br');
  const original = Buffer.from(JSON.stringify(Array.from({ length: 1000 }, (_, id) => ({ id, name: 'original' }))));
  try {
    await mkdir(browser);
    await writeFile(fixture, original);
    for (const quality of [6, 11]) {
      const manifest = await prepareBrotli(browser, quality);
      const store = await createCompressionStore(browser);
      assert.deepEqual(store.stats, { quality, buildHits: 1, runtimeFallbacks: 0 });
      const { body, etag } = (await store('/data.json')).representations.get('br');
      assert.deepEqual(body, await readFile(sidecar));
      assert.equal(etag, manifest.files['data.json'].brotliEtag);
      assert.deepEqual(brotliDecompressSync(body), original);
    }
    await writeFile(sidecar, 'corrupt');
    const corrupt = await createCompressionStore(browser);
    assert.equal(corrupt.stats.runtimeFallbacks, 1);
    assert.deepEqual(brotliDecompressSync((await corrupt('/data.json')).representations.get('br').body), original);
    await rm(sidecar);
    const missing = await createCompressionStore(browser);
    assert.equal(missing.stats.runtimeFallbacks, 1);
    assert.deepEqual(brotliDecompressSync((await missing('/data.json')).representations.get('br').body), original);
    await prepareBrotli(browser, 11);
    const store = await createCompressionStore(browser);
    const changed = Buffer.from(original.toString().replaceAll('original', 'modified'));
    assert.equal(changed.length, original.length);
    await writeFile(fixture, changed);
    assert.deepEqual(brotliDecompressSync((await store('/data.json')).representations.get('br').body), changed);
    assert.equal(store.stats.runtimeFallbacks, 1);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});


test('serves real SQL endpoints with byte-equivalent fixture controls and correct HTTP semantics', async () => {
  const sources = ['api', 'fixtures'];
  const endpoints = [
    ['/api/v1/dashboard/summary', 'dashboard-summary.json'],
    ['/api/v1/products/preview', 'products-preview.json'],
    ['/api/v1/products', 'products.json'],
    ['/api/v1/analytics/order-totals', 'analytics-order-totals.json'],
    ['/api/v1/orders?page=1', 'orders-pages/1.json'],
    ['/api/v1/orders?page=2', 'orders-pages/2.json'],
    ['/api/v1/orders?page=400', 'orders-pages/400.json'],
  ];
  for (const dataSource of sources) {
    const { server, url } = await serve(0, { dataSource });
    try {
      for (const [endpoint, fixture] of endpoints) {
        const original = await readFile(join(buildDirectory, 'browser', 'fixtures', fixture));
        const response = await wireRequest(url + endpoint, { 'Accept-Encoding': 'identity' });
        assert.equal(response.status, 200, endpoint);
        assert.equal(response.headers['x-data-source'], dataSource);
        assert.equal(response.headers['content-type'], 'application/json');
        assert.equal(response.headers['cache-control'], 'public, no-cache');
        assert.equal(response.headers.vary, 'Accept-Encoding');
        assert.match(response.headers['server-timing'], /data;dur=/);
        if (dataSource === 'api') assert.match(response.headers['server-timing'], /sql;dur=/);
        assert.deepEqual(response.body, original, endpoint);

        const revalidate = await wireRequest(url + endpoint, {
          'Accept-Encoding': 'identity', 'If-None-Match': response.headers.etag,
        });
        assert.equal(revalidate.status, 304, endpoint);
        assert.equal(revalidate.headers.etag, response.headers.etag);
        assert.equal(revalidate.headers.vary, 'Accept-Encoding');
        assert.equal(revalidate.body.length, 0);

        const compressed = await wireRequest(url + endpoint, { 'Accept-Encoding': 'br' });
        if (original.length >= 1024) {
          assert.equal(compressed.headers['content-encoding'], 'br');
          assert.deepEqual(brotliDecompressSync(compressed.body), original);
          assert.notEqual(compressed.headers.etag, response.headers.etag);
        } else {
          assert.deepEqual(compressed.body, original);
        }
      }
      for (const endpoint of ['/api/v1/orders?page=0', '/api/v1/orders?page=1.5',
        '/api/v1/orders?page=1&page=2', '/api/v1/orders?page=1&extra=x',
        '/api/v1/orders?page=99999999999999999', '/api/v1/products?limit=999']) {
        const result = await wireRequest(url + endpoint);
        assert.equal(result.status, 400, endpoint);
        assert.equal(result.headers['cache-control'], 'no-store');
        assert.ok(JSON.parse(result.body).error);
      }
      for (const endpoint of ['/api/v1/orders?page=401', '/api/v1/missing', '/api']) {
        const result = await wireRequest(url + endpoint);
        assert.equal(result.status, 404, endpoint);
        assert.ok(JSON.parse(result.body).error);
      }
      const head = await wireRequest(url + '/api/v1/products', { 'Accept-Encoding': 'br' }, 'HEAD');
      assert.equal(head.status, 200);
      assert.equal(head.headers['content-encoding'], 'br');
      assert.ok(Number(head.headers['content-length']) > 0);
      assert.equal(head.body.length, 0);
      const invalidMethod = await wireRequest(url + '/api/v1/products', {}, 'POST');
      assert.equal(invalidMethod.status, 405);
      assert.equal(invalidMethod.headers.allow, 'GET, HEAD');
    } finally {
      await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
  }
});


test('product SQL search returns the exact client-side matches, with literal query semantics', async () => {
  const products = JSON.parse(await readFile(join(buildDirectory, 'browser', 'fixtures', 'products.json')));
  const cases = [
    { query: ' Product 4999 ', category: 'all' },
    { query: '1', category: 'all' },
    { query: 'cat', category: 'all' },
    { query: '', category: 'Books' },
    { query: '1', category: 'Books' },
    { query: 'ELECTRONICS', category: 'Books' },
    { query: 'no-matching-product', category: 'all' },
    { query: '%', category: 'all' },
    { query: '_', category: 'all' },
    { query: "' OR 1=1 --", category: 'all' },
    { query: '', category: 'unknown' },
  ];
  for (const dataSource of ['api', 'fixtures']) {
    const { server, url } = await serve(0, { dataSource });
    try {
      for (const { query, category } of cases) {
        const params = new URLSearchParams({ q: query, category });
        const expected = products.filter(product =>
          (category === 'all' || product.category === category) &&
          [product.name, product.category, product.description].some(value =>
            value.toLowerCase().includes(query.trim().toLowerCase())));
        const endpoint = url + '/api/v1/products?' + params;
        const result = await wireRequest(endpoint, { 'Accept-Encoding': 'identity' });
        assert.equal(result.status, 200);
        assert.equal(result.headers['x-data-source'], dataSource);
        assert.deepEqual(JSON.parse(result.body), expected);
        const validation = await wireRequest(endpoint, { 'Accept-Encoding': 'identity', 'If-None-Match': result.headers.etag });
        assert.equal(validation.status, 304);
      }
      for (const query of ['q=a&q=b', 'category=Books&category=Home', 'category=', 'sort=price']) {
        assert.equal((await wireRequest(url + '/api/v1/products?' + query)).status, 400);
      }
    } finally {
      await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
  }
});


test('product pages preserve total count, filter ordering, boundaries and cache validation', async () => {
  const products = JSON.parse(await readFile(join(buildDirectory, 'browser', 'fixtures', 'products.json')));
  const cases = [
    { query: '', category: 'all', page: 1 },
    { query: '', category: 'all', page: 62 },
    { query: '', category: 'all', page: 100 },
    { query: '', category: 'Books', page: 20 },
    { query: '1', category: 'Books', page: 2 },
    { query: '499', category: 'all', page: 1 },
    { query: 'not-found', category: 'all', page: 1 },
  ];
  for (const dataSource of ['api', 'fixtures']) {
    const { server, url } = await serve(0, { dataSource });
    try {
      for (const { query, category, page } of cases) {
        const matches = products.filter(product =>
          (category === 'all' || product.category === category) &&
          [product.name, product.category, product.description].some(value => value.toLowerCase().includes(query)));
        const endpoint = url + '/api/v1/products/pages?' + new URLSearchParams({ q: query, category, page: String(page) });
        const response = await wireRequest(endpoint, { 'Accept-Encoding': 'identity' });
        assert.equal(response.status, 200);
        assert.deepEqual(JSON.parse(response.body), {
          total: matches.length, page, pageSize: 50, products: matches.slice((page - 1) * 50, page * 50),
        });
        const cached = await wireRequest(endpoint, { 'Accept-Encoding': 'identity', 'If-None-Match': response.headers.etag });
        assert.equal(cached.status, 304);
      }
      for (const params of ['page=0', 'page=-1', 'page=1.5', 'page=1&page=2', 'page=99999999999999999', 'limit=5000']) {
        assert.equal((await wireRequest(url + '/api/v1/products/pages?' + params)).status, 400);
      }
      for (const params of ['page=101','category=Books&page=21','q=not-found&page=2']) {
        assert.equal((await wireRequest(url + '/api/v1/products/pages?' + params)).status, 404);
      }
    } finally {
      await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
  }
});

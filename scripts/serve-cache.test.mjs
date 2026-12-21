import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { buildDirectory, serve } from './serve.mjs';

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

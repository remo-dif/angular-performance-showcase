import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { promisify } from 'node:util';
import { brotliCompress, constants, gzip } from 'node:zlib';

const compressBrotli = promisify(brotliCompress);
const compressGzip = promisify(gzip);
const minimumSize = 1024;

const contentTypes = new Map([
  ['.html', 'text/html;charset=utf-8'],
  ['.js', 'text/javascript;charset=utf-8'],
  ['.css', 'text/css;charset=utf-8'],
  ['.json', 'application/json'],
]);

export function contentEtag(bytes) {
  return `"${createHash('sha256').update(bytes).digest('hex')}"`;
}

function qualityValues(header) {
  const qualities = new Map();
  for (const item of (header ?? '').split(',')) {
    const [encoding, ...parameters] = item.trim().toLowerCase().split(';');
    if (!encoding) continue;
    const value = parameters.map(parameter => parameter.trim()).find(parameter => parameter.startsWith('q='));
    const quality = value === undefined ? 1 : Number(value.slice(2));
    qualities.set(encoding, Number.isFinite(quality) && quality >= 0 && quality <= 1 ? quality : 0);
  }
  return qualities;
}

// Implicit identity is the fallback unless explicitly excluded or preferred.
export function negotiateEncoding(header, encodings) {
  const qualities = qualityValues(header);
  const identityQuality = qualities.get('identity') ?? (qualities.get('*') === 0 ? 0 : undefined);
  const supported = ['br', 'gzip']
    .filter(encoding => encodings.includes(encoding))
    .map(encoding => ({ encoding, quality: qualities.get(encoding) ?? qualities.get('*') ?? 0 }))
    .filter(candidate => candidate.quality > 0)
    .sort((a, b) => b.quality - a.quality);
  if (encodings.includes('identity') && identityQuality > (supported[0]?.quality ?? 0)) return 'identity';
  if (supported.length) return supported[0].encoding;
  return encodings.includes('identity') && identityQuality !== 0 ? 'identity' : undefined;
}

function safeFile(directory, pathname) {
  const file = resolve(directory, `.${pathname}`);
  const local = relative(directory, file);
  if (!local || local === '..' || local.startsWith(`..${sep}`) || isAbsolute(local)) return undefined;
  return file;
}

async function listTextFiles(browserDirectory) {
  const entries = await readdir(browserDirectory, { recursive: true, withFileTypes: true });
  return entries.filter(entry => entry.isFile() && contentTypes.has(extname(entry.name)))
    .map(entry => join(entry.parentPath, entry.name)).sort();
}

function compressBr(original, quality) {
  return compressBrotli(original, { params: { [constants.BROTLI_PARAM_QUALITY]: quality } });
}

export async function makeTextRepresentations(original, { brotli = () => compressBr(original, 6), contentType = 'application/json', lastModified } = {}) {
  const representations = new Map([['identity', original]]);
  if (original.length >= minimumSize) {
    const [br, gz] = await Promise.all([brotli(), compressGzip(original, { level: 6 })]);
    for (const [encoding, bytes] of [['br', br], ['gzip', gz]]) {
      if (bytes.length < original.length) representations.set(encoding, bytes);
    }
  }
  return {
    contentType,
    lastModified,
    representations: new Map([...representations].map(([encoding, body]) =>
      [encoding, { body, etag: contentEtag(body) }],
    )),
  };
}

export function matchesEtag(condition, etag) {
  return condition?.split(',').some(value => {
    const tag = value.trim();
    return tag === '*' || tag.replace(/^W\//, '') === etag;
  });
}

export function sendText(request, response, text, { compression = 'auto', cacheControl = 'no-store' } = {}) {
  const encodings = [...text.representations.keys()].filter(encoding =>
    compression === 'auto' || encoding === 'identity' || encoding === compression,
  );
  const encoding = negotiateEncoding(request.headers['accept-encoding'], encodings);
  response.setHeader('Vary', 'Accept-Encoding');
  if (!encoding) {
    response.writeHead(406, { 'Cache-Control': 'no-store' }).end();
    return;
  }
  const { body, etag } = text.representations.get(encoding);
  response.setHeader('Cache-Control', cacheControl);
  if (text.lastModified) response.setHeader('Last-Modified', text.lastModified);
  if (cacheControl === 'public, no-cache') {
    response.setHeader('ETag', etag);
    if (matchesEtag(request.headers['if-none-match'], etag)) {
      response.writeHead(304).end();
      return;
    }
  }
  response.setHeader('Content-Type', text.contentType);
  response.setHeader('Content-Length', body.length);
  if (encoding !== 'identity') response.setHeader('Content-Encoding', encoding);
  response.writeHead(200).end(request.method === 'HEAD' ? undefined : body);
}

function brotliDirectory(browserDirectory) {
  return resolve(browserDirectory, '..', 'brotli');
}

function assetKey(browserDirectory, file) {
  return relative(browserDirectory, file).split(sep).join('/');
}

export async function prepareBrotli(browserDirectory, quality = 11) {
  if (![6, 11].includes(quality)) throw new Error('Brotli quality must be 6 or 11');
  const started = performance.now();
  const directory = brotliDirectory(browserDirectory);
  const files = {};
  await mkdir(directory, { recursive: true });
  // Sequential compression keeps build memory bounded at quality 11.
  for (const file of await listTextFiles(browserDirectory)) {
    const original = await readFile(file);
    if (original.length < minimumSize) continue;
    const bytes = await compressBr(original, quality);
    const key = assetKey(browserDirectory, file);
    const entry = { originalBytes: original.length, originalEtag: contentEtag(original) };
    if (bytes.length < original.length) {
      const target = join(directory, key + '.br');
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, bytes);
      Object.assign(entry, { brotliBytes: bytes.length, brotliEtag: contentEtag(bytes) });
    }
    files[key] = entry;
  }
  const manifest = { quality, preparationMs: performance.now() - started, files };
  await writeFile(join(directory, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  return manifest;
}

export async function readBrotliManifest(browserDirectory) {
  try {
    return JSON.parse(await readFile(join(brotliDirectory(browserDirectory), 'manifest.json'), 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return undefined;
    throw error;
  }
}

export async function createCompressionStore(browserDirectory) {
  const manifest = await readBrotliManifest(browserDirectory);
  const stats = { quality: manifest?.quality, buildHits: 0, runtimeFallbacks: 0 };

  async function getBrotli(file, original) {
    const key = assetKey(browserDirectory, file);
    const entry = manifest?.files[key];
    if (entry?.originalEtag === contentEtag(original)) {
      if (entry.brotliEtag) {
        const bytes = await readFile(join(brotliDirectory(browserDirectory), key + '.br'))
          .catch(error => {
            if (error.code === 'ENOENT') return undefined;
            throw error;
          });
        if (bytes && contentEtag(bytes) === entry.brotliEtag) {
          stats.buildHits++;
          return bytes;
        }
      } else {
        stats.buildHits++;
        return original;
      }
    }
    // A changed file or a build without sidecars can still be served correctly.
    stats.runtimeFallbacks++;
    return compressBr(original, 6);
  }

  const files = new Map();

  async function lookup(file) {
    try {
      const metadata = await stat(file, { bigint: true });
      if (!metadata.isFile()) return undefined;
      const version = `${metadata.ino}:${metadata.size}:${metadata.mtimeNs}:${metadata.ctimeNs}`;
      const cached = files.get(file);
      if (cached?.version === version) return cached.value;
      const value = (async () => {
        const original = await readFile(file);
        return makeTextRepresentations(original, {
          brotli: () => getBrotli(file, original),
          contentType: contentTypes.get(extname(file)),
          lastModified: new Date(Number(metadata.mtimeMs)).toUTCString(),
        });
      })();
      files.set(file, { version, value });
      try {
        return await value;
      } catch (error) {
        if (files.get(file)?.value === value) files.delete(file);
        throw error;
      }
    } catch (error) {
      if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return undefined;
      throw error;
    }
  }

  // Read precompressed assets and prepare Gzip before listening.
  const textFiles = await listTextFiles(browserDirectory);
  for (let index = 0; index < textFiles.length; index += 8) {
    await Promise.all(textFiles.slice(index, index + 8).map(lookup));
  }

  const lookupPath = async pathname => {
    const file = safeFile(browserDirectory, pathname);
    if (file && contentTypes.has(extname(file))) {
      return lookup(file);
    }
    // Ordinary extensionless SPA routes receive index.html. Leave unusual
    // paths and existing extensionless resources to the existing static server.
    if (/^\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]*$/.test(pathname)) {
      if (file) {
        const metadata = await stat(file).catch(error => {
          if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return undefined;
          throw error;
        });
        if (metadata) return undefined;
      }
      return lookup(join(browserDirectory, 'index.html'));
    }
    return undefined;
  };
  return Object.assign(lookupPath, { stats });
}

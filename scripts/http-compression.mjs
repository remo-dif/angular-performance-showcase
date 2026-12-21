import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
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

export async function createCompressionStore(browserDirectory) {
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
        const representations = new Map([['identity', original]]);
        if (original.length >= minimumSize) {
          const [br, gz] = await Promise.all([
            compressBrotli(original, { params: { [constants.BROTLI_PARAM_QUALITY]: 6 } }),
            compressGzip(original, { level: 6 }),
          ]);
          for (const [encoding, bytes] of [['br', br], ['gzip', gz]]) {
            if (bytes.length < original.length) representations.set(encoding, bytes);
          }
        }
        return {
          contentType: contentTypes.get(extname(file)),
          lastModified: new Date(Number(metadata.mtimeMs)).toUTCString(),
          representations: new Map([...representations].map(([encoding, body]) =>
            [encoding, { body, etag: contentEtag(body) }],
          )),
        };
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

  // Prepare the static build once before listening; update a changed text file on demand.
  const entries = await readdir(browserDirectory, { recursive: true, withFileTypes: true });
  const textFiles = entries.filter(entry => entry.isFile() && contentTypes.has(extname(entry.name)))
    .map(entry => join(entry.parentPath, entry.name));
  for (let index = 0; index < textFiles.length; index += 8) {
    await Promise.all(textFiles.slice(index, index + 8).map(lookup));
  }

  return async pathname => {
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
}

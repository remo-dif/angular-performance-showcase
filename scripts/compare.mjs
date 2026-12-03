import { readFile } from 'node:fs/promises';

function stableChunkName(name) {
  const match = name.match(/^(main|polyfills|styles|chunk)-[A-Za-z0-9]+(\.(?:js|css))$/);
  if (!match) return name;
  return match[1] === 'chunk' ? 'lazy-chunks.js' : `${match[1]}${match[2]}`;
}

async function metrics(directory) {
  const summary = await readFile(`${directory}/summary.md`, 'utf8');
  const result = new Map();
  for (const line of summary.split(/\r?\n/)) {
    if (!line.startsWith('|')) continue;
    const cells = line.split('|').slice(1, -1).map(cell => cell.trim());
    if (cells.length !== 7 || !/^\d+$/.test(cells[2])) continue;
    const [scenario, metric, samplesText, medianText, , minText, maxText] = cells;
    const samples = Number(samplesText);
    const median = Number(medianText);
    const min = Number(minText);
    const max = Number(maxText);
    if (!samples || ![median, min, max].every(Number.isFinite)) continue;
    const key = `${stableChunkName(scenario)} | ${metric}`;
    const existing = result.get(key);
    if (existing) {
      existing.samples += samples;
      existing.median += median;
      existing.min += min;
      existing.max += max;
    } else {
      result.set(key, { samples, median, min, max });
    }
  }
  return result;
}

function format(value) {
  return value.toFixed(2);
}

const [folderA, folderB, ...extra] = process.argv.slice(2);
if (!folderA || !folderB || extra.length) {
  throw new Error('Usage: pnpm compare <folderA> <folderB>');
}

const [before, after] = await Promise.all([metrics(folderA), metrics(folderB)]);
console.log('Lighthouse simulated metrics are near-deterministic under comparable conditions. Change is B - A; only non-overlapping min/max ranges are clear.');
console.log(`Comparing ${folderA} (A) with ${folderB} (B).`);
console.log('| Scenario | Metric | A median [min–max] | B median [min–max] | Change (B - A) | Verdict |');
console.log('| --- | --- | ---: | ---: | ---: | --- |');

for (const key of [...new Set([...before.keys(), ...after.keys()])].sort()) {
  const [scenario, metric] = key.split(' | ', 2);
  const a = before.get(key);
  const b = after.get(key);
  if (!a || !b) {
    console.log(`| ${scenario} | ${metric} | ${a ? `${format(a.median)} [${format(a.min)}–${format(a.max)}]` : '—'} | ${b ? `${format(b.median)} [${format(b.min)}–${format(b.max)}]` : '—'} | — | missing from one run |`);
    continue;
  }
  const change = b.median - a.median;
  const verdict = a.max < b.min ? 'clear (higher)' : b.max < a.min ? 'clear (lower)' : 'inconclusive';
  console.log(`| ${scenario} | ${metric} | ${format(a.median)} [${format(a.min)}–${format(a.max)}] | ${format(b.median)} [${format(b.min)}–${format(b.max)}] | ${change >= 0 ? '+' : ''}${format(change)} | ${verdict} |`);
}

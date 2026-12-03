import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

function row(scenario, metric, samples) {
  const sorted = samples.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  return `| ${scenario} | ${metric} | ${sorted.length} | ${median.toFixed(2)} | ${sorted[0].toFixed(2)} | ${sorted.at(-1).toFixed(2)} |`;
}

export async function summarize(directory) {
  const read = async path => JSON.parse(await readFile(`${directory}/${path}`, 'utf8'));
  const { environment, chunks } = await read('bundle.json');
  const lighthouse = new Map();
  for (const file of (await readdir(`${directory}/lighthouse`)).filter(name => name.endsWith('.json')).sort()) {
    const scenario = file.replace(/-\d+\.json$/, '');
    const { report } = await read(`lighthouse/${file}`);
    const reports = lighthouse.get(scenario) ?? [];
    reports.push(report);
    lighthouse.set(scenario, reports);
  }
  const rows = [];
  for (const [scenario, reports] of lighthouse) {
    rows.push(row(scenario, 'Lighthouse performance (0-100)', reports.map(report => report.categories.performance.score * 100)));
    for (const audit of ['first-contentful-paint', 'largest-contentful-paint', 'speed-index', 'total-blocking-time', 'cumulative-layout-shift']) {
      rows.push(row(scenario, audit, reports.map(report => report.audits[audit]?.numericValue)));
    }
  }
  for (const file of (await readdir(`${directory}/interactions`)).filter(name => name.endsWith('.json')).sort()) {
    const { repetitions } = await read(`interactions/${file}`);
    rows.push(row(file.slice(0, -5), 'Action to ready frame (ms)', repetitions.map(run => run.durationMs)));
  }
  for (const { chunk, rawBytes, gzipBytes } of chunks) {
    rows.push(row(chunk, 'Raw bytes', [rawBytes]), row(chunk, 'Gzip bytes', [gzipBytes]));
  }

  await writeFile(`${directory}/summary.md`, [
    '# Measurement summary', '',
    ...Object.entries(environment).map(([key, value]) => `- ${key}: ${value}`), '',
    'Lighthouse timing audits are in milliseconds. Cumulative layout shift is unitless.', '',
    '| Scenario | Metric | Samples | Median | Min | Max |',
    '| --- | --- | ---: | ---: | ---: | ---: |',
    ...rows.filter(Boolean), '',
  ].join('\n'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('Usage: pnpm summary results/<git-sha>');
  await summarize(process.argv[2]);
}

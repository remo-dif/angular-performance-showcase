import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const [directory, browserDirectory = 'dist/angular-performance-showcase/browser'] = process.argv.slice(2);
if (!directory) throw new Error('Usage: node scripts/summarize-analytics-trace.mjs <results-directory> [browser-output]');

const benchmark = JSON.parse(await readFile(join(directory, 'interactions/analytics-chart.json'), 'utf8'));
const chunks = (await readdir(browserDirectory)).filter(name => /^chunk-.*\.js$/.test(name));
const chartSources = (await Promise.all(chunks.map(async name => ({
  name,
  source: await readFile(join(browserDirectory, name), 'utf8'),
})))).filter(({ source }) => source.includes('chartPoints='));
if (chartSources.length !== 1) throw new Error('Expected one production Analytics chart chunk.');
const [{ name: chartChunk, source }] = chartSources;
const chartStart = source.indexOf('chartPoints=');
const chartEnd = source.indexOf('}static{', chartStart);
if (chartEnd < chartStart) throw new Error('Could not identify the compiled chart derivation.');

function position(offset) {
  return {
    line: source.slice(0, offset).split('\n').length - 1,
    column: offset - source.lastIndexOf('\n', offset - 1) - 1,
  };
}

const start = position(chartStart);
const end = position(chartEnd);
if (start.line !== end.line) throw new Error('Expected a single-line compiled chart derivation.');

function fileName(url) {
  if (!url) return '';
  try {
    return basename(new URL(url).pathname);
  } catch {
    return '';
  }
}

function isChartFrame(frame) {
  return fileName(frame.url) === chartChunk &&
    frame.lineNumber === start.line &&
    frame.columnNumber >= start.column && frame.columnNumber < end.column;
}

function isBodyFrame(frame) {
  return frame.functionName === 'parseBody' && /^main-.*\.js$/.test(fileName(frame.url));
}

// Clip intervals to the selected window and merge overlaps before summing.
function unionMs(intervals, windowStart, windowEnd) {
  const clipped = intervals
    .map(([from, to]) => [Math.max(from, windowStart), Math.min(to, windowEnd)])
    .filter(([from, to]) => to > from)
    .sort((a, b) => a[0] - b[0]);
  let total = 0;
  let previousEnd = windowStart;
  for (const [from, to] of clipped) {
    total += Math.max(0, to - Math.max(from, previousEnd));
    previousEnd = Math.max(previousEnd, to);
  }
  return total / 1000;
}

function sampleProfile(events, marker, windowStart, windowEnd) {
  const profile = events.find(event => event.name === 'Profile' &&
    event.pid === marker.pid && event.tid === marker.tid);
  if (!profile) throw new Error('Renderer CPU profile not found.');
  const chunks = events.filter(event => event.name === 'ProfileChunk' &&
    event.pid === profile.pid && event.id === profile.id).sort((a, b) => a.ts - b.ts);
  const nodes = new Map();
  for (const chunk of chunks) {
    for (const node of chunk.args.data.cpuProfile?.nodes ?? []) nodes.set(node.id, node);
  }
  let timestamp = profile.args.data.startTime;
  const chartIntervals = [];
  const bodyIntervals = [];
  let sampleCount = 0;
  let chartSamples = 0;
  let bodySamples = 0;
  for (const chunk of chunks) {
    const { cpuProfile, timeDeltas = [] } = chunk.args.data;
    const samples = cpuProfile?.samples ?? [];
    if (samples.length !== timeDeltas.length) throw new Error('CPU profile samples and time deltas differ.');
    for (let index = 0; index < samples.length; index++) {
      const previous = timestamp;
      timestamp += timeDeltas[index];
      if (timestamp <= windowStart || previous >= windowEnd) continue;
      sampleCount++;
      const stack = [];
      let node = nodes.get(samples[index]);
      if (!node) throw new Error('CPU profile sample has no node.');
      while (node) {
        stack.push(node.callFrame);
        node = nodes.get(node.parent);
      }
      if (stack.some(isChartFrame)) {
        chartIntervals.push([previous, timestamp]);
        chartSamples++;
      }
      if (stack.some(isBodyFrame)) {
        bodyIntervals.push([previous, timestamp]);
        bodySamples++;
      }
    }
  }
  if (!sampleCount || timestamp < windowEnd) throw new Error('CPU profile does not cover the response window.');
  return {
    profileSamples: sampleCount,
    chartSamples,
    bodySamples,
    chartSampleMs: unionMs(chartIntervals, windowStart, windowEnd),
    parseBodySampleMs: unionMs(bodyIntervals, windowStart, windowEnd),
    combinedSampleMs: unionMs([...chartIntervals, ...bodyIntervals], windowStart, windowEnd),
  };
}

const repetitions = [];
for (const repetition of benchmark.repetitions) {
  if (repetition.error || !repetition.tracePath) throw new Error(`Incomplete trace repetition ${repetition.run}`);
  const { traceEvents } = JSON.parse(gunzipSync(await readFile(repetition.tracePath)));
  const markers = traceEvents.filter(event => event.name === 'benchmark-ready-frame');
  if (markers.length !== 1) throw new Error(`Expected one ready marker, run ${repetition.run}`);
  const [marker] = markers;
  if (Math.abs(marker.args.data.startTime - repetition.readyFrameMs) > 0.1) {
    throw new Error(`Ready marker does not match the recorded frame, run ${repetition.run}`);
  }
  const actionEnd = marker.ts;
  const actionStart = actionEnd - repetition.durationMs * 1000;
  const responseEnd = actionEnd - repetition.responseEndToReadyMs * 1000;
  const mainThread = traceEvents.filter(event =>
    event.pid === marker.pid && event.tid === marker.tid && event.ph === 'X' && Number.isFinite(event.dur));
  const intervals = names => mainThread.filter(event => names.includes(event.name))
    .map(event => [event.ts, event.ts + event.dur]);
  const tasks = mainThread.filter(event => event.name === 'RunTask' &&
    event.ts < actionEnd && event.ts + event.dur > actionStart);
  repetitions.push({
    run: repetition.run,
    tracePath: repetition.tracePath,
    actionToReadyMs: repetition.durationMs,
    actionToDataRequestMs: repetition.dataResource.startTime - repetition.startMs,
    dataResourceMs: repetition.dataResource.duration,
    responseToReadyMs: repetition.responseEndToReadyMs,
    dataDecodedBytes: repetition.dataResource.decodedBodySize,
    longTaskCount: repetition.longTaskCount,
    actionMainThreadBusyMs: unionMs(intervals(['RunTask']), actionStart, actionEnd),
    responseMainThreadBusyMs: unionMs(intervals(['RunTask']), responseEnd, actionEnd),
    maxActionTaskMs: Math.max(0, ...tasks.map(event => event.dur)) / 1000,
    responseStyleLayoutMs: unionMs(intervals(['UpdateLayoutTree', 'RecalculateStyles', 'Layout']), responseEnd, actionEnd),
    responsePaintMs: unionMs(intervals(['PrePaint', 'Paint', 'Layerize']), responseEnd, actionEnd),
    ...sampleProfile(traceEvents, marker, responseEnd, actionEnd),
  });
}

if (!repetitions.some(repetition => repetition.chartSamples > 0)) {
  throw new Error('No chart derivation samples matched the production source. Verify the measured bundle.');
}

function stats(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  return { samples: sorted.length, median, min: sorted[0], max: sorted.at(-1), p75: sorted[Math.ceil(sorted.length * 0.75) - 1] };
}

const metrics = Object.fromEntries(Object.keys(repetitions[0]).filter(key =>
  key !== 'run' && typeof repetitions[0][key] === 'number').map(key => [
  key, stats(repetitions.map(repetition => repetition[key])),
]));
const result = {
  environment: benchmark.environment,
  traceCategories: benchmark.traceCategories,
  networkConditions: benchmark.networkConditions,
  chartSource: {
    chunk: chartChunk,
    sha256: createHash('sha256').update(source).digest('hex'),
    start,
    end,
  },
  method: 'Align the renderer main-thread trace to benchmark-ready-frame; use resource timing to bound the response-end-to-ready window. Merge overlapping timeline intervals. Attribute sampled CPU time to matching frames (inclusive call stacks); estimates depend on sampling and trace overhead. parseBody includes response decoding and JSON parsing. The chart derivation is identified by its compiled source location. Neither metric is exact isolated CPU time.',
  repetitions,
  metrics,
};
await writeFile(join(directory, 'trace-analysis.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ chartSource: result.chartSource, metrics }, null, 2));

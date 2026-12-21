import type { CDPSession } from "@playwright/test";
import { writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

export const traceCategories = [
  "devtools.timeline",
  "disabled-by-default-devtools.timeline",
  "disabled-by-default-devtools.timeline.frame",
  "disabled-by-default-devtools.timeline.stack",
  "disabled-by-default-v8.cpu_profiler",
  "blink.user_timing",
  "loading",
  "toplevel",
  "v8",
];

export async function startPerformanceTrace(cdp: CDPSession) {
  await cdp.send("Tracing.start", {
    transferMode: "ReturnAsStream",
    traceConfig: { includedCategories: traceCategories },
  });
}

export async function savePerformanceTrace(cdp: CDPSession, path: string) {
  const complete = new Promise<{
    stream?: string;
    dataLossOccurred: boolean;
  }>((resolve) => cdp.once("Tracing.tracingComplete", resolve));
  await cdp.send("Tracing.end");
  const { stream, dataLossOccurred } = await complete;
  if (!stream) throw new Error("Chrome did not return a trace stream");

  const chunks: Buffer[] = [];
  try {
    let eof = false;
    while (!eof) {
      const result = await cdp.send("IO.read", { handle: stream });
      chunks.push(Buffer.from(result.data, result.base64Encoded ? "base64" : "utf8"));
      eof = result.eof;
    }
  } finally {
    await cdp.send("IO.close", { handle: stream });
  }
  await writeFile(path, gzipSync(Buffer.concat(chunks)));
  if (dataLossOccurred) throw new Error("Chrome reported trace data loss");
}

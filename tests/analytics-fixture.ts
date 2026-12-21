import { readFile } from "node:fs/promises";

export async function expectedChartPoints(): Promise<string> {
  const orders: Array<{ total: number }> = JSON.parse(
    await readFile("generated/orders.json", "utf8"),
  );
  const totals = orders.slice(0, 10000).map(({ total }) => total);
  if (totals.length !== 10000) throw new Error("Expected 10,000 chart totals");
  const max = Math.max(1, ...totals);
  return totals
    .map(
      (total, index) =>
        `${((index * 1000) / totals.length).toFixed(2)},${(240 - (total * 230) / max).toFixed(2)}`,
    )
    .join(" ");
}

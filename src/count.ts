import { readFileSync } from "node:fs";
const lines = readFileSync(process.argv[2] ?? "pane.log", "utf8").split("\n");
const counts = new Map<string, number>();
let prev = "";
for (const line of lines) {
  const m = line.match(/\s([a-z-]+\/[a-z-]+|[a-z-]+)$/);
  if (!m || m[1] === prev) continue;
  prev = m[1];
  counts.set(prev, (counts.get(prev) ?? 0) + 1);
}
for (const [rule, n] of counts) console.log(`eslint_rule_total{rule="${rule}"} ${n}`);
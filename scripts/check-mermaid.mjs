// Renders every Mermaid diagram in the given Markdown files and fails on syntax errors.
// Usage: node scripts/check-mermaid.mjs $(grep -rl "```mermaid" docs README.md)
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const files = process.argv.slice(2);
const blocks = files.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/```mermaid\n([\s\S]*?)```/g)].map((m, i) => ({ f, i, code: m[1] })));
const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(`<html><body><script src="https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js"></script></body></html>`);
await p.waitForFunction(() => window.mermaid);
await p.evaluate(() => window.mermaid.initialize({ startOnLoad: false }));
let bad = 0;
for (const blk of blocks) {
  const r = await p.evaluate(async (code) => { try { await window.mermaid.render("m" + Math.random().toString(36).slice(2), code); return "ok"; } catch (e) { return String(e.message || e).slice(0, 200); } }, blk.code);
  if (r !== "ok") bad++;
  console.log(r === "ok" ? "OK " : "ERR", blk.f, "#" + blk.i, r === "ok" ? "" : r);
}
await b.close();
process.exit(bad ? 1 : 0);

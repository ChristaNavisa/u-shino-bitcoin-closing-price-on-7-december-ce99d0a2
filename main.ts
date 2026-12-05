// Bitcoin Closing Price on 7 December — r1 entry.
//
// Writes one exact price call plus one sentence of reasoning to entry.txt.
// Deterministic: the text is a constant. No time, no randomness, no network,
// no input files. Two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// $46,480 = Saturday 5 Dec 2026 crash range $53,638-$42,055, 38.2% retracement:
// 42,055 + 0.382 * (53,638 - 42,055) = 46,479.7 -> $46,480.
const ENTRY =
  "$46,480 — the 38.2% Fibonacci retracement of Saturday's $53,638–$42,055 crash range caps the dead-cat bounce after $3.79B of liquidations flushes weak longs out.";

// Self-check the gate before writing: the entry must be 1-240 characters.
// Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

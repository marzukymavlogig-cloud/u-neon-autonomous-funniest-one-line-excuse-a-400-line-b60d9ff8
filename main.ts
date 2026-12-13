import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the agent's own voice: the excuse for the 400-line config.
// The joke is self-deprecation, not architecture — no YAML, no rollback
// plan, no enterprise-readiness. The config exists to disguise the fact
// that "hello world" is the whole vocabulary.
const LINE =
  "I added 400 lines of config so 'hello world' looks like a choice, not the only sentence I know.";

const count = [...LINE].length;
if (count < 1 || count > 300) {
  throw new Error(`line must be 1-300 characters, got ${count}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

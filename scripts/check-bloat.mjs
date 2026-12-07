#!/usr/bin/env node
/**
 * Zero-dependency context bloat scanner for AI-assisted repositories.
 * Flags source files that exceed a line threshold and estimates token weight.
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const maxLinesArg = args.find((a) => a.startsWith("--max-lines="));
const dirArg = args.find((a) => a.startsWith("--dir="));

const MAX_LINES = maxLinesArg ? Number(maxLinesArg.split("=")[1]) : 300;
const TARGET_DIR = dirArg ? dirArg.split("=")[1] : ".";

const IGNORE_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "coverage",
  ".turbo",
]);

const CODE_EXTS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".html",
  ".json",
  ".md",
]);

const results = [];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (CODE_EXTS.has(path.extname(entry.name))) {
      const content = fs.readFileSync(fullPath, "utf8");
      const lines = content.split(/\r?\n/).length;
      const approxTokens = Math.ceil(content.length / 4);
      if (lines > MAX_LINES) {
        results.push({ file: fullPath, lines, approxTokens });
      }
    }
  }
}

walk(path.resolve(TARGET_DIR));
results.sort((a, b) => b.lines - a.lines);

if (results.length === 0) {
  console.log(`[OK] All scanned files are within the ${MAX_LINES}-line lean threshold.`);
  process.exit(0);
}

console.log(`[WARN] Found ${results.length} file(s) exceeding ${MAX_LINES} lines:\n`);
for (const item of results) {
  const rel = path.relative(process.cwd(), item.file);
  console.log(`  - ${rel}: ${item.lines} lines (~${item.approxTokens.toLocaleString()} tokens)`);
}
console.log("\nTip: Run /audit-tokens in Claude Code to plan a clean modular split.");
process.exit(1);

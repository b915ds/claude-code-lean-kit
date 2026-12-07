# CLAUDE.md — Lean Engineering Rules

## Core Principles
1. **Minimal Diffs**: Modify only the lines strictly required for the task. Do not reformat unrelated files or rename working symbols.
2. **No Speculative Abstractions**: Do not introduce factory layers, generic wrappers, or feature flags unless explicitly requested or reused in at least 3 places.
3. **Keep Files Small**: Target under 300 lines per source file. If a file grows beyond 300 lines, propose a clean module split before adding new logic.
4. **Zero Dead Code**: Remove unused imports, variables, commented-out blocks, and obsolete helpers immediately when editing a file.
5. **Token-Efficient Context**: Inspect targeted line ranges or use search tools before reading entire large files.

## Verification Checklist Before Finishing
- Run `npm run check:bloat` to confirm no file grew excessively large.
- Run `npm run lint` (Biome) to ensure clean formatting and zero lint warnings.
- Run `npm run deadcode` (Knip) after refactors to catch orphaned exports or dependencies.

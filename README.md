# claude-code-lean-kit

A lightweight, zero-bloat configuration kit and CLI audit tool for **Claude Code** + **TypeScript** workflows.

Designed for solo builders and small teams who want to prevent context bloat, eliminate dead code, and cut unnecessary token consumption during AI-assisted development.

## Why This Exists

Iterative AI coding sessions often accumulate:
- Oversized files that burn context window tokens on every read
- Unused exports, dead helper functions, and orphan dependencies
- Inconsistent formatting that causes noisy diffs

`claude-code-lean-kit` combines strict `CLAUDE.md` engineering rules, reusable `.claude/commands/` slash commands, `PostToolUse` formatting hooks (Biome), dead-code detection (Knip), and a zero-dependency Node.js bloat scanner.

## What's Included

```text
claude-code-lean-kit/
├── CLAUDE.md                        # Lean coding & minimal-diff rules for Claude Code
├── .claude/
│   ├── settings.json                # PostToolUse auto-format hook using Biome
│   └── commands/
│       ├── simplify.md              # /simplify - refactor & prune redundant code
│       └── audit-tokens.md          # /audit-tokens - find context-heavy files
├── scripts/
│   └── check-bloat.mjs              # Zero-dependency CLI scanner for oversized files
├── biome.json                       # Fast linter & formatter config
├── knip.json                        # Dead-code & unused dependency config
├── package.json                     # Ready-to-run npm scripts
└── LICENSE                          # MIT License
```

## Quick Start

### 1. Clone or copy into your project
```bash
git clone https://github.com/b915ds/claude-code-lean-kit.git
cd claude-code-lean-kit
npm install
```

### 2. Run the bloat & dead-code checks
```bash
# Scan for oversized files that waste AI context tokens (default threshold: 300 lines)
npm run check:bloat

# Run Biome lint & format check
npm run lint

# Detect unused files, exports, and dependencies with Knip
npm run deadcode

# Run all checks together
npm run lean:check
```

### 3. Use inside Claude Code
Copy `CLAUDE.md` and the `.claude/` directory into the root of any TypeScript/JavaScript project, then run:
- `/simplify` — Reviews your recent `git diff` and removes redundant wrappers, dead branches, and speculative abstractions without altering behavior.
- `/audit-tokens` — Identifies files exceeding line/token budgets and recommends clean modular splits.

## Customizing the Bloat Scanner

Pass a custom line threshold or target directory:
```bash
node scripts/check-bloat.mjs --max-lines=250 --dir=src
```

## License

MIT © 2026 GRAEYONE

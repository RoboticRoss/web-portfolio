# Feature workflow

Start a fresh session for each feature. Send these prompts in order.

1. **Plan** — Read AGENTS.md. Inspect the relevant code for [feature and requirements]. Ask about blockers, then list exact files, steps, tests and acceptance criteria. Wait for approval without editing.
2. **Implement** — Approved. Implement the planned slice, including tests. Preserve unrelated work. Flag any necessary scope change before proceeding.
3. **Validate** — Run all AGENTS.md checks. Fix new regressions and rerun. Summarize results, edge cases and remaining baseline failures. Propose a one-line rule for any repeat mistake.

## Local design loop

Use Node 24, npm and Google Chrome. Run `npm ci` for a fresh checkout.

- Run `npm run storybook` and open http://localhost:6006 for isolated component states.
- Run `npm run dev -- --host 127.0.0.1 --port 4174 --strictPort` for the full site. Keep it running for `npm run audit:site`. Lighthouse writes artifacts/lighthouse.json.
- Run `npm run test:e2e` for viewport screenshots in artifacts/ and axe results. Playwright starts Vite if needed. Inspect failures with `npx playwright show-trace <trace.zip>`.
- Compare screenshots with the previous run before overwriting them. Review interaction states manually. Use `npm run format -- <changed files>` only on scoped files.

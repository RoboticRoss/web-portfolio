# Portfolio workflow

Keep updates, plans and summaries concise. Read only relevant files and summarize logs.

## Architecture

- React 19, React Router 7, Vite 7, strict TypeScript and plain CSS. Phaser and Three.js support interactive demos.
- Keep routes in `src/App.tsx` and feature code under `src/pages/<feature>`. Reuse shared layout, sections and UI in `src/components`. Keep content in `src/data`.
- Use `src/main.tsx` as the sole browser entry. Reuse CSS variables in `src/style.css`.
- Keep functions focused. Introduce no explicit or implicit `any`.

## Execution rules

1. Plan first. Inspect relevant files, clarify blockers, list exact files, steps and acceptance checks. Wait for explicit approval before modifying files or installing packages.
2. Implement one approved slice at a time. Keep unrelated changes out. Add unit or integration tests for new logic. Use Storybook for reusable visual states.
3. Validate separately. Fix issues introduced by the slice and rerun checks. Report unrelated failures separately with evidence. Never weaken checks or claim a green build while failures remain.
4. For UI changes inspect mobile, tablet and desktop screenshots, keyboard navigation, visible focus, contrast, overflow and reduced motion. Compare against the baseline in docs/design-baseline.md.
5. Keep commits scoped. Push only when requested.
6. After a recurring mistake propose a short preventive rule here for approval before the next task.

## Verification

Run `npm run verify` before marking a feature complete. It stops at the first failure. Run remaining checks individually if blocked.

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run test:e2e` (local Google Chrome)
- `npm run build`

For story changes run `npm run build-storybook`. For design work follow docs/PIV.md.

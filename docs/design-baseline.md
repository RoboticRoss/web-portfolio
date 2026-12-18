# Homepage before redesign

Captured on Chrome against the site at 0209e32. The images show the initial viewport. Animation timing varies between runs.

| Viewport | Observation |
| --- | --- |
| [390 × 844](baseline/mobile.png) | Both ends of the name are clipped. The two actions stack. |
| [768 × 1024](baseline/tablet.png) | The name still extends past the viewport. |
| [1440 × 900](baseline/desktop.png) | The full name fits and actions sit side by side. |

## Accessibility

All four homepage sections rendered at each width. Axe failed at all three widths. The page lacks a main landmark and a level-one heading, and content sits outside landmarks. Mobile and tablet also have a button without an accessible name. Desktop contrast findings varied between runs. Recheck against the animated background and verify keyboard access manually.

## Lighthouse

A single simulated mobile run against a local optimized Vite preview scored 53 performance, 88 accessibility, 100 best practices and 83 SEO. Largest contentful paint was 12.9 seconds and transfer size was about 31 MiB. These are lab results. Review large media and route bundles before redesigning.

To reproduce while TypeScript is blocked, run `npx vite build`, then `npm run preview -- --host 127.0.0.1 --port 4174 --strictPort` and `npm run audit:site` in another terminal. Stop any dev server on that port first. This diagnostic skips type checking. Use the full build for release validation.

## Existing verification failures

- TypeScript reports 12 errors across CookieClicker, GameOfLife and OpenWorld, blocking the production build. They include missing automation references, mismatched props and unused variables.
- ESLint reports 10 issues in existing project data and interactive demos, including explicit any, unused variables and a hook dependency issue.
- Vite warns about duplicate JSX configuration, CSS import order and large chunks.

Keep the checks strict. Address these issues in separately approved slices.

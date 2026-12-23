# Evidence

All files here come from real test runs. Test users are fake and are deleted after the tests.

| Folder | Purpose | How it was made | Test cases | How to open |
| --- | --- | --- | --- | --- |
| `screenshots/` | Pictures of important pages | `page.screenshot()` in `tests/ui/screenshots.spec.js` | SHOT-001 to SHOT-003 | Double-click the file |
| `videos/` | Films of four tests | `npm run test:video`, then copied from `test-results/video-demo/` | AUTH-002, UI-005-1, UI-007, UI-019 | Open in Chrome, Edge or VLC |
| `traces/` | A recorded test with every step | `npm run test:trace`, then copied from `test-results/trace-demo/` | UI-007 | `npx playwright show-trace evidence/traces/add-to-cart-UI-007.zip` |
| `codegen/` | Original Codegen recording | Playwright Codegen, recorded by hand in the browser | See `docs/TEST-EVIDENCE.md` | Open in a text editor |
| `responsive/` | Pages in four screen sizes | `tests/responsive/responsive.spec.js` | RES-001, RES-005 | Double-click the file |
| `visual/` | Visual testing pictures from Chunk 06 | See `docs/VISUAL-AND-BROWSER-TESTING.md` | VIS tests | Double-click the file |

The desktop and mobile layout pictures are only in `responsive/`, so they are not stored twice.
Visual baselines stay in `tests/visual/visual.spec.js-snapshots/`.

The full list of files is in `docs/TEST-EVIDENCE.md`.

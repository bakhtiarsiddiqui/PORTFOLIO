# Test results

Validation used a temporary clean copy of the candidate on macOS because the workspace's pre-existing Node modules included macOS dataless files. The app was installed and run against a fresh dependency tree using the committed lockfile.

| Command | Result |
| --- | --- |
| `npm install --no-audit --no-fund` | Passed |
| `npm ci --offline --no-audit --no-fund` | Passed with a fresh dependency tree |
| `npm run build` | TypeScript and Vite passed. Vite reported a large lazy scene chunk |
| `npm run lint` | Passed |
| `npm test` | 8 passed |
| `npm run test:browser` | 10 passed on Apple M1 Metal in final production preview. The preceding nine-test suite passed with SwiftShader |

The browser matrix includes 1920×1080, 1440×900, 1366×768, 768×1024 and 390×844. Tests cover loaded actors and canvas, banner present/reset, one navigation after repeated clicks, transition, direct URL and refresh, browser Back/Forward, cancellation by history, keyboard, mobile touch, reduced motion, audio opt-in, missing GLB, unavailable WebGL and clicking the 3D banner hit area. Caught test failures are simulated to validate fallback. The successful throne interaction produced no uncaught page errors.

Screenshots are written to Playwright's test output directory. Set `NAZARICK_RECORD=1` to retain recordings with Playwright's encoder installed. See [performance notes](PERFORMANCE_NOTES.md) for renderer and timing details.

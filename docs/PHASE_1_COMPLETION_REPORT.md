# Project Nazarick Phase 1

The feature branch integrates the supplied React Three Fiber prototype into the portfolio. The new home renders a Gothic throne room with the two supplied GLBs, an interactive skinned Projects banner and the Frost Fracture transition. The Hall of Conquests presents SandeshVani, InfraImpact and Chargeback Sentinel. The original portfolio remains accessible at `/portfolio`.

## Run locally

Use Node.js 22.12+ (Node 22.22.2 was used for validation).

```bash
npm ci
npm run dev
npm run build
npm run lint
npm test
npx playwright install chromium
npm run test:browser
```

The browser suite runs against the last production build using Vite preview. See [test results](TEST_RESULTS.md) for executed checks and [performance notes](PERFORMANCE_NOTES.md) for the measured browser configuration.

## Scope and remaining verification

The two characters are the original rigid-weighted blockouts. The Sovereign has no eye joints or seated animation. Both proxy files are preserved and verified structurally. The scene uses original procedural architecture, material details and banner graphics. The implementation includes one opt-in impact cue. Dedicated lift and transition audio remain future asset work.

The production build has a large lazy-loaded Three.js chunk. Browser tests cover Chrome and touch emulation. Chrome reached 60.0 FPS in the sampled idle shot on Apple M1 Metal. Software rendering was substantially slower. See the [asset manifest](ASSET_MANIFEST.md) and [Phase 2 handoff](PHASE_2_HANDOFF.md).

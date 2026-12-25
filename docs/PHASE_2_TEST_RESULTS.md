# Validation
The clean dependency install used npm ci --offline --no-audit --no-fund in the isolated Phase 1 checkout. npm run build, npm run lint and npm run test passed. Vitest passed 15 cases including the original proxy checks. The production preview passed 14 Chrome Playwright cases. The previous test for an unavailable Warden now intercepts the new model. The projected hit test uses the new banner coordinates.

```sh
npm ci
npm run build
npm run lint
npm run test
npx playwright install chromium
NAZARICK_NATIVE_GPU=1 NAZARICK_RECORD=1 npm run test:browser
```

The measured Chrome run set NAZARICK_CHROME to the installed Chrome executable. Safari WebDriver rejected session creation because Allow Remote Automation was disabled. Playwright Firefox failed to open its profile on two launch attempts. Neither browser has a passing result. Touch coverage uses Chrome emulation.

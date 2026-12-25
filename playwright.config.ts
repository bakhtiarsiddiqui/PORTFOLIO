import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  timeout: 60_000,
  use: {
    baseURL: 'http://127.0.0.1:4181',
    video: process.env.NAZARICK_RECORD ? 'on' : 'off',
    launchOptions: {
      executablePath: process.env.NAZARICK_CHROME,
      args: process.env.NAZARICK_NATIVE_GPU ? [] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4181 --strictPort',
    url: 'http://127.0.0.1:4181',
    timeout: 30_000,
    reuseExistingServer: false,
  },
});

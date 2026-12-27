import { expect, test } from '@playwright/test';
import type { Page, TestInfo } from '@playwright/test';

const banner = (page: Page) =>
  page.getByRole('button', {
    name: 'Enter the Hall of Conquests to explore projects',
  });
const screenshot = (page: Page, info: TestInfo, name: string) =>
  page.screenshot({ path: info.outputPath(name + '.png') });

test('rendered throne interaction, synchronized transition and history', async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.status')).toHaveText('', { timeout: 20_000 });
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Audio off' })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
  await screenshot(page, info, '01-throne');
  const renderer = await page
    .locator('.world-canvas canvas')
    .evaluate((canvas: HTMLCanvasElement) => {
      const gl = canvas.getContext('webgl2');
      const debug = gl?.getExtension('WEBGL_debug_renderer_info');
      return gl && debug
        ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
        : 'Unavailable';
    });
  const timing = await page.evaluate(
    () =>
      new Promise<{
        frames: number;
        fps: number;
        medianMs: number;
        p95Ms: number;
      }>((resolve) => {
        const intervals: number[] = [];
        requestAnimationFrame((start) => {
          let previous = start;
          const frame = (time: number) => {
            intervals.push(time - previous);
            previous = time;
            if (time - start < 2000) requestAnimationFrame(frame);
            else {
              const ordered = intervals.sort((a, b) => a - b);
              resolve({
                frames: ordered.length,
                fps: (ordered.length * 1000) / (time - start),
                medianMs: ordered[Math.floor(ordered.length / 2)],
                p95Ms:
                  ordered[Math.max(0, Math.ceil(ordered.length * 0.95) - 1)],
              });
            }
          };
          requestAnimationFrame(frame);
        });
      }),
  );
  await info.attach('frame-pacing', {
    body: JSON.stringify({ renderer, ...timing }, null, 2),
    contentType: 'application/json',
  });
  console.log('Throne room frame pacing', { renderer, ...timing });
  await page.mouse.move(1250, 170);
  await page.waitForTimeout(450);
  await screenshot(page, info, '02-tracking');
  await banner(page).hover();
  await expect(banner(page)).toHaveAttribute('data-state', 'present');
  await page.waitForTimeout(800);
  await screenshot(page, info, '03-banner-raised');
  await page.mouse.move(700, 650);
  await expect(banner(page)).toHaveAttribute('data-state', 'idle', {
    timeout: 3000,
  });
  await banner(page).evaluate((button) => {
    (button as HTMLButtonElement).click();
    (button as HTMLButtonElement).click();
  });
  await expect(banner(page)).toHaveAttribute('data-state', 'transition');
  await screenshot(page, info, '04-frost-fracture');
  await expect(page).toHaveURL('/projects');
  await expect(page.locator('main')).toBeFocused();
  await expect(
    page.getByRole('heading', { name: 'Hall of Conquests' }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'SandeshVani' }),
  ).toBeVisible();
  await screenshot(page, info, '05-projects');
  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect(banner(page)).toHaveAttribute('data-state', 'idle');
  await page.goForward();
  await expect(page).toHaveURL('/projects');
  expect(errors).toEqual([]);
});

for (const [width, height] of [
  [1920, 1080],
  [1366, 768],
  [768, 1024],
  [390, 844],
]) {
  test(`responsive navigation at ${width} × ${height}`, async ({
    browser,
  }, info) => {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: width <= 768,
      reducedMotion: 'reduce',
    });
    try {
      const page = await context.newPage();
      await page.goto('/');
      await expect(banner(page)).toBeInViewport();
      await expect(
        page.getByRole('button', { name: 'Reduce motion' }),
      ).toHaveAttribute('aria-pressed', 'true');
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      if (width === 390) {
        await expect(page.locator('.status')).toHaveText('', {
          timeout: 20_000,
        });
        await screenshot(page, info, '06-mobile');
        await banner(page).tap();
      } else {
        await banner(page).focus();
        await page.keyboard.press('Enter');
      }
      await expect(page).toHaveURL('/projects');
      await expect(
        page.getByText('Project details', { exact: false }).first(),
      ).toBeVisible();
    } finally {
      await context.close();
    }
  });
}

test('failed GLB retains the gateway and direct portfolio', async ({
  page,
}) => {
  await page.route('**/models/warden.glb', (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('status')).toContainText(
    '3D hall is unavailable',
  );
  await banner(page).click();
  await expect(page).toHaveURL('/projects');
  await page.goto('/portfolio');
  await expect(
    page.getByRole('heading', { name: 'Featured Work' }),
  ).toBeVisible();
});

test('direct route cancels a pending selection', async ({ page }) => {
  await page.goto('/portfolio');
  await page.getByRole('link', { name: 'Return to the throne' }).click();
  await expect(banner(page)).toHaveAttribute('data-state', 'idle');
  await banner(page).evaluate((button) =>
    (button as HTMLButtonElement).click(),
  );
  await page.goBack();
  await expect(page).toHaveURL('/portfolio');
  await expect(
    page.getByRole('heading', { name: 'Featured Work' }),
  ).toBeVisible();
});

test('audio is opt-in and can be turned off', async ({ page }) => {
  await page.goto('/');
  const audio = page.getByRole('button', { name: /Audio (on|off)/ });
  await expect(audio).toHaveAttribute('aria-pressed', 'false');
  await audio.click();
  await expect(audio).toHaveAttribute('aria-pressed', 'true');
  await audio.click();
  await expect(audio).toHaveAttribute('aria-pressed', 'false');
});

test('unsupported WebGL still exposes the portfolio routes', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      return type.startsWith('webgl')
        ? null
        : Reflect.apply(getContext, this, [type, ...args]);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto('/');
  await expect(page.getByRole('status')).toContainText(
    '3D hall is unavailable',
  );
  await page
    .getByRole('link', { name: 'Skip to projects', exact: true })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Chargeback Sentinel' }),
  ).toBeVisible();
});

test('the 3D banner hit area presents and opens the gateway', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(banner(page)).toHaveAttribute('data-state', 'idle');
  // The initial camera projects the center of the skinned cloth to this point.
  await page.mouse.move(1015, 490);
  await expect(banner(page)).toHaveAttribute('data-state', 'present');
  await page.mouse.click(1015, 490);
  await expect(page).toHaveURL('/projects');
});

for (const [label, anchor] of [
  ['About', 'about'],
  ['Tech Stack', 'skills'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
]) {
  test(
    label + ' guardian presents and reaches its chamber',
    async ({ page }, info) => {
      await page.goto('/');
      await expect(page.locator('.status')).toHaveText('', { timeout: 20000 });
      const guardian = page.getByRole('button', { name: label, exact: true });
      await guardian.focus();
      await expect(guardian).toHaveAttribute('data-state', 'present');
      await page.keyboard.press('Enter');
      await expect(guardian).toHaveAttribute('data-state', 'transition');
      await page.waitForTimeout(240);
      await screenshot(page, info, 'cover-' + anchor);
      await expect(page).toHaveURL('/' + anchor);
      await expect(page.locator('main')).toBeFocused();
      await expect(page.locator('#realm-title')).toBeVisible();
      await expect(page.locator('.transition-veil')).toHaveCSS('opacity', '0');
      await expect(page.locator('.exhibition canvas')).toBeVisible();
      await page.goBack();
      await expect(page).toHaveURL('/');
    },
  );
}

test('Escape cancels a gateway and leaves the other guardians usable', async ({
  page,
}) => {
  await page.goto('/');
  await expect(banner(page)).toHaveAttribute('data-state', 'idle');
  await banner(page).click();
  await expect(banner(page)).toHaveAttribute('data-state', 'transition');
  await page.keyboard.press('Escape');
  await expect(page.locator('.transition-veil')).toHaveCSS('opacity', '0');
  await page.waitForTimeout(850);
  await expect(page).toHaveURL('/');
  await page.getByRole('button', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL('/contact');
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute(
    'href',
    'mailto:bakhtiarsiddiqui2@gmail.com',
  );
});

test('settings persist through reload, audio needs a fresh gesture and menu restores focus', async ({
  page,
}) => {
  await page.goto('/about');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await page.getByLabel('Quality').selectOption('LITE');
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await page.getByRole('button', { name: 'Audio off' }).click();
  await page.getByRole('button', { name: 'Reduce motion' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Audio off' })).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Reduce motion' }),
  ).toHaveAttribute('aria-pressed', 'true');
  await menu.click();
  await expect(page.getByLabel('Quality')).toHaveValue('LITE');
  await page.getByRole('link', { name: 'Tech Stack' }).click();
  await page.getByRole('button', { name: 'Frontend' }).click();
  await page.getByRole('link', { name: /InfraImpact/ }).click();
  await expect(page).toHaveURL('/projects/infraimpact');
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'InfraImpact',
  );
  await page.getByRole('link', { name: 'All projects →' }).click();
  await expect(page.locator('details')).toHaveCount(3);
});

test('every chamber has a narrow HTML route with WebGL unavailable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      return type.startsWith('webgl')
        ? null
        : Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  for (const path of ['about', 'experience', 'projects', 'skills', 'contact']) {
    await page.goto('/' + path);
    await expect(page.locator('#realm-title')).toBeVisible();
    await expect(page.locator('.realm-content .reading').first()).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(390);
    await expect(
      page.getByRole('link', { name: 'Direct portfolio ↗' }),
    ).toHaveAttribute('href', '/portfolio');
  }
});

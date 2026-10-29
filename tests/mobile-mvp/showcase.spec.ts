import { test, expect } from './fixtures';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';

const projects = [
  { title: 'Ferrum: Layer II', id: 'ferrum-ii' },
  { title: 'RedLLM', id: 'redllm' },
  { title: 'Custom LibreWolf', id: 'custom-librewolf' },
];

for (const width of [320, 390]) {
  test.describe(`work showcase at ${width}px`, () => {
    test.use({ viewport: { width, height: 844 } });

    test('work index, complete navigation, and return from a project', async ({ page }, testInfo) => {
      await page.goto('/');
      const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
      await expect(nav).toBeVisible();
      const workBox = (await nav.getByRole('link', { name: 'Almanac home', exact: true }).boundingBox())!;
      const exploreBox = (await nav.locator('summary').boundingBox())!;
      expect(workBox.x + workBox.width).toBeLessThan(exploreBox.x);
      await expect(page.locator('.work-list > li')).toHaveCount(3);
      const title = page.locator('.work-list h2').first();
      expect((await title.boundingBox())!.y).toBeLessThan(180);
      await nav.locator('summary').click();
      await expect(nav.getByRole('link', { name: 'Notebooks', exact: true })).toBeVisible();
      await expect(nav.getByRole('link', { name: 'Gallery', exact: true })).toBeVisible();
      await nav.locator('summary').click();
      await page.locator('.work-actions a.lightbox').first().click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).not.toBeVisible();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: testInfo.outputPath('home-screen.png') });
      await page.screenshot({ path: testInfo.outputPath('home.png'), fullPage: true });
      await page.locator('.work-list').getByRole('link', { name: 'Ferrum: Layer II', exact: true }).click();
      await expect(page.locator('.project-overview')).toBeVisible();
      await nav.getByRole('link', { name: 'Almanac home', exact: true }).click();
      await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
    });

    for (const project of projects) {
      test(`${project.id}: evidence zoom, close, and build notes`, async ({ page }, testInfo) => {
        await page.goto(`/projects/${project.id}`);
        await expect(page.locator('.overview-context')).toBeVisible();
        const opener = page.locator('.overview-evidence figcaption a');
        await opener.click();
        const viewer = page.getByRole('dialog', { name: 'Evidence image' });
        await expect(viewer).toBeVisible();
        await expect(viewer.locator('img')).toBeVisible();
        await expect.poll(() => viewer.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
        await viewer.getByRole('button', { name: 'Zoom in', exact: true }).click();
        expect(await viewer.locator('.viewer-viewport').evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
        await viewer.getByRole('button', { name: 'Fit image', exact: true }).click();
        await page.screenshot({ path: testInfo.outputPath('evidence.png') });
        await viewer.getByRole('button', { name: 'Close', exact: true }).click();
        await expect(viewer).not.toBeVisible();
        await expect(opener).toBeFocused();
        await page.locator('.project-overview').getByRole('link', { name: 'Build notes', exact: true }).click();
        expect(await page.locator('#build-notes').evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(46);
        await page.goto(`/projects/${project.id}`);
        await page.screenshot({ path: testInfo.outputPath('project.png'), fullPage: false });
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      });
    }
  });
}

test('landscape touch view hides floating instruments and the image viewer remains usable', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true });
  const page = await context.newPage();
  await page.route(/cdn\.jsdelivr\.net\/.*katex/i, route => route.abort());
  await page.goto('/projects/ferrum-ii');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await expect(page.locator('.project-overview')).toBeVisible();
  await expect(page.locator('#instrument-panel')).not.toBeVisible();
  await expect(page.locator('#snn-panel')).not.toBeVisible();
  await page.locator('.overview-evidence figcaption a').click();
  const viewer = page.getByRole('dialog');
  await expect(viewer).toBeVisible();
  await expect(viewer.getByRole('button', { name: 'Close', exact: true })).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(viewer).not.toBeVisible();
  await context.close();
});

for (const width of [320, 430]) {
  test(`every project and archive index reflows at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 932 });
    const paths = readdirSync('dist/projects', { withFileTypes: true })
      .filter(entry => entry.isDirectory())
      .map(entry => `/projects/${entry.name}`);
    paths.push('/', '/catalog', '/logbook', '/notebooks', '/hardware', '/gallery', '/about');
    for (const path of paths) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), path).toBe(200);
      await expect(page.locator('main')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
    }
  });
}

test('all local image references in the built archive exist', () => {
  const pages = readdirSync('dist', { recursive: true }) as string[];
  const missing = new Set<string>();
  for (const file of pages.filter(file => file.endsWith('.html') && statSync(`dist/${file}`).isFile())) {
    const html = readFileSync(`dist/${file}`, 'utf8');
    for (const match of html.matchAll(/<img\b[^>]*\bsrc="(\/[^"?#]+)[^"]*"/g)) {
      if (!existsSync(`dist${decodeURI(match[1])}`)) missing.add(match[1]);
    }
  }
  expect([...missing]).toEqual([]);
});

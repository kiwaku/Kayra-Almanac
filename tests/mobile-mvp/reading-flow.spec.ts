import { test, expect } from './fixtures';

test.use({ viewport: { width: 390, height: 844 } });

test('project overview, contents jump, and compact masthead', async ({ page }) => {
  await page.goto('/projects/hephaestus');
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
  expect((await nav.boundingBox())!.height).toBeLessThan(70);
  await expect(page.getByRole('region', { name: 'Project overview' })).toBeVisible();
  const image = page.locator('.overview-evidence img');
  expect((await image.boundingBox())!.y).toBeLessThan(500);
  const contents = page.locator('.page-contents');
  await contents.locator('summary').click();
  const link = contents.getByRole('link').filter({ hasText: 'Diagram 1' });
  await expect(link).toBeVisible();
  const hash = await link.getAttribute('href');
  await link.click();
  await expect(contents).not.toHaveAttribute('open', '');
  const top = await page.locator(hash!).evaluate(el => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(60);
  expect(top).toBeLessThan(150);
  await nav.getByRole('link', { name: 'Almanac home' }).click();
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
  await page.goto('/projects/ferrum-ii');
  await expect(page.locator('#build-notes > h1').first()).not.toBeVisible();
});

test('phone filters combine domain and status, restore state, and reset', async ({ page }) => {
  await page.goto('/catalog');
  const filters = page.locator('.phone-filters');
  await filters.locator('summary').click();
  await filters.getByLabel('Domain', { exact: true }).selectOption('security');
  await filters.getByLabel('Status', { exact: true }).selectOption('active');
  await filters.getByRole('button', { name: 'Apply filters' }).click();
  await expect(page).toHaveURL(/domain=security&status=active/);
  const rows = page.locator('#project-list > li:visible');
  expect(await rows.count()).toBeGreaterThan(0);
  for (const row of await rows.all()) {
    expect(await row.getAttribute('data-domain')).toContain('security');
    expect(await row.getAttribute('data-status')).toBe('active');
  }
  await filters.locator('summary').click();
  await expect(filters.getByLabel('Domain', { exact: true })).toHaveValue('security');
  await filters.getByRole('link', { name: 'Reset' }).click();
  await expect(page.locator('#project-list > li:visible')).toHaveCount(12);
});

test('reference table has its own scroll area and a visible cue', async ({ page }) => {
  await page.goto('/notebooks/hephaestus-hardware');
  const wrapper = page.locator('.table-scroll').first();
  await expect(wrapper).toHaveAttribute('tabindex', '0');
  await expect(page.locator('.table-hint').first()).toBeVisible();
  expect(await wrapper.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
  await wrapper.evaluate(el => el.scrollLeft = el.scrollWidth);
  expect(await wrapper.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('gallery filters by project and photos retain consistent thumbnails', async ({ page }) => {
  await page.goto('/gallery');
  await page.getByLabel('Project', { exact: true }).selectOption('hephaestus');
  await page.getByRole('button', { name: 'View', exact: true }).click();
  await expect(page).toHaveURL(/\/gallery\?project=hephaestus/);
  await expect(page.locator('#gallery-filter-status')).toBeVisible();
  const sections = page.locator('[data-gallery-group]:visible');
  for (const section of await sections.all()) expect(await section.getAttribute('data-project')).toBe('hephaestus');
  const photo = page.locator('[data-gallery-group]:visible .media-photo img').first();
  await expect(photo).toBeVisible();
  const bounds = (await photo.boundingBox())!;
  expect(Math.abs(bounds.height / bounds.width - 0.75)).toBeLessThan(0.02);
  await photo.click();
  await expect(page.getByRole('dialog', { name: 'Evidence image' })).toBeVisible();
});

test('list dates stay intact, metadata stays secondary, About has no empty source disclosure', async ({ page }) => {
  await page.goto('/notebooks');
  for (const date of await page.locator('time.entry-date').all()) {
    expect(await date.evaluate(el => getComputedStyle(el).whiteSpace)).toBe('nowrap');
  }
  await page.goto('/notebooks/hephaestus-hardware');
  await expect(page.locator('.notebook-entry .meta .tags')).not.toBeVisible();
  await page.goto('/logbook');
  await expect(page.locator('.entry-tags').first()).not.toBeVisible();
  await expect(page.locator('.entry-date a').first()).toBeVisible();
  await page.goto('/about');
  await expect(page.locator('details.raw')).toHaveCount(0);
  await page.getByRole('navigation', { name: 'About sections' }).getByRole('link', { name: 'Contact' }).click();
  const top = await page.locator('#contact').evaluate(el => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(60);
});

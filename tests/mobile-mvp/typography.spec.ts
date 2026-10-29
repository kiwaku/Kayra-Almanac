import { test, expect } from './fixtures';

for (const width of [320, 390]) {
  test(`phone typography stays consistent at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const home = page.getByRole('link', { name: 'Almanac home', exact: true });
    await expect(home).toHaveText('');
    await expect(home.locator('img')).toBeVisible();
    await expect(page.locator('.mobile-nav')).toHaveCSS('position', 'sticky');
    await expect(page.locator('.work-archive li > span').first()).toHaveCSS('font-size', '12px');
    const menu = page.locator('.mobile-menu summary');
    const brandBounds = (await home.boundingBox())!;
    const menuBounds = (await menu.boundingBox())!;
    expect(brandBounds.x + brandBounds.width).toBeLessThan(menuBounds.x);

    await page.goto('/projects/hephaestus');
    const year = page.locator('.project-page > h1 > .muted');
    await expect(year).toHaveCSS('font-size', '12px');
    await expect(year).toHaveCSS('font-style', 'normal');
    await expect(year).toHaveCSS('font-weight', '400');
    await expect(year).toHaveCSS('white-space', 'nowrap');
    await expect(page.locator('.log-date').first()).toHaveCSS('font-size', '12px');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

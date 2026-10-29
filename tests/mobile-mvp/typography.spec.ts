import { test, expect } from './fixtures';

for (const width of [320, 390]) {
  test(`phone typography stays consistent at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const wordmark = page.locator('.mobile-home');
    await expect(wordmark).toHaveCSS('font-style', 'italic');
    await expect(wordmark).toHaveCSS('font-weight', '700');
    await expect(wordmark).toHaveCSS('font-size', '18px');
    await expect(wordmark).toHaveCSS('font-family', 'Arial, Helvetica, sans-serif');
    await expect(page.locator('.work-archive li > span').first()).toHaveCSS('font-size', '12px');
    const menu = page.locator('.mobile-menu summary');
    const brandBounds = (await wordmark.boundingBox())!;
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

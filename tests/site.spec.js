import { test, expect } from '@playwright/test';

test('all routes render without browser errors and unknown routes offer a way home', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const [path, title] of [
    ['/', 'Define your silhouette.'],
    ['/about', 'ABOUT iNOAHJI'],
    ['/contact', 'CONTACT'],
    ['/store', 'OUR STORE'],
    ['/missing-page', '404 — PAGE NOT FOUND'],
  ]) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(title);
  }
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL('/');
  expect(errors).toEqual([]);
});

test('mobile section links close the menu on the current page and after changing routes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Toggle menu' });
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  for (const section of ['COLLECTION', 'CAMPAIGN']) {
    await toggle.click();
    await menu.getByRole('link', { name: section }).click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeHidden();
    await expect(page.locator(`#${section.toLowerCase()}`)).toBeInViewport();
  }
  await page.goto('/about');
  await toggle.click();
  await menu.getByRole('link', { name: 'CAMPAIGN' }).click();
  await expect(page).toHaveURL('/#campaign');
  await expect(menu).toBeHidden();
  await expect(page.locator('#campaign')).toBeInViewport();
});

test('Escape closes the menu and returns focus; desktop hides the mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Toggle menu' });
  await toggle.click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'ABOUT' }).focus();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator('#mobile-navigation')).toBeHidden();
});

test('demo form validates inputs and never navigates or sends a request', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(page.getByRole('status')).toBeEmpty();
  await page.getByLabel('Name', { exact: true }).fill('Test User');
  await page.getByLabel('Email', { exact: true }).fill('invalid');
  await page.getByLabel('Message', { exact: true }).fill('Test message');
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(page.getByRole('status')).toBeEmpty();
  await page.getByLabel('Email', { exact: true }).fill('test@example.com');
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('повідомлення не надіслано');
  await expect(page.getByLabel('Message', { exact: true })).toHaveValue('Test message');
  await expect(page).toHaveURL('/contact');
  expect(requests).toEqual([]);
  await page.getByLabel('Message', { exact: true }).fill('Changed message');
  await expect(page.getByRole('status')).toBeEmpty();
});

test('footer campaign link navigates without reloading the document', async ({ page }) => {
  await page.goto('/about');
  await page.evaluate(() => { window.navigationMarker = true; });
  await page.locator('footer').getByRole('link', { name: 'Campaign', exact: true }).click();
  await expect(page).toHaveURL('/#campaign');
  await expect(page.locator('#campaign')).toBeInViewport();
  expect(await page.evaluate(() => window.navigationMarker)).toBe(true);
});

test('product images load and the about canvas draws visible pixels', async ({ page }) => {
  await page.goto('/store');
  const images = page.locator('.productCard img');
  await expect(images).toHaveCount(4);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  await page.goto('/about');
  await expect(page.getByRole('img', { name: 'Pixelated iNOAHJI portrait' })).toBeVisible();
  await expect.poll(() => page.locator('canvas').evaluate(canvas => {
    const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    return pixels.some((value, index) => index % 4 === 3 && value > 0);
  })).toBe(true);
});

for (const width of [320, 390, 768, 1440]) {
  test(`pages fit the viewport at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/about', '/contact', '/store', '/missing-page']) {
      await page.goto(path);
      const sizes = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }));
      expect(sizes.content, path).toBeLessThanOrEqual(sizes.viewport);
    }
  });
}

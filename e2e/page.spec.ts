import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('starts dark, then remembers light mode', async ({ page }) => {
  const body = page.locator('body');

  await page.goto('./');
  await expect(body).toHaveCSS('background-color', 'rgb(28, 28, 28)');

  await page.getByRole('button', { name: 'Light mode' }).click();
  await expect(body).toHaveCSS('background-color', 'rgb(240, 240, 240)');

  await page.reload();
  await expect(body).toHaveCSS('background-color', 'rgb(240, 240, 240)');
  await expect(page.getByRole('button', { name: 'Dark mode' })).toBeVisible();
});

for (const theme of ['dark', 'light']) {
  test(`has no accessibility problems in ${theme} mode`, async ({ page }) => {
    await page.addInitScript(
      (saved) => localStorage.setItem('theme', saved),
      theme
    );
    await page.goto('./');
    const { violations } = await new AxeBuilder({ page }).analyze();

    expect(violations).toEqual([]);

    await page.getByRole('button', { name: 'Cancel the order' }).click();
    const cancelled = await new AxeBuilder({ page }).analyze();

    expect(cancelled.violations).toEqual([]);
  });
}

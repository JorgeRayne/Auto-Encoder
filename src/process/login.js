import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://main-v2.iswimsinc.com/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('VL5TOF');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('qwerqwer');
  await page.getByRole('button', { name: '  Sign me in' }).click();
});
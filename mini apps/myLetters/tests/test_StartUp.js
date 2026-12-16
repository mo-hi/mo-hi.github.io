import { test, expect } from '@playwright/test';

test('startup test', async ({ page }) => {
// check the sidebar item
  const sidebarItem = page.locator('text=Sidebar Item'); // Replace with the actual text or selector of your sidebar item
  await expect(sidebarItem).toBeVisible();
  await page.goto('http://localhost:3000'); // Replace with your app's URL
  await expect(page).toHaveTitle(/My Letters/); // Replace with your app's title
});
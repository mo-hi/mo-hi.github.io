import { test, expect } from '@playwright/test';

function test_editor() {
  test('Texteditor öffnen und schließen', async ({ page }) => {
    await page.locator('#id-btn-texteditor').click();
    await expect(page.locator('#')).toBeVisible();
    await page.locator('#id-btn-texteditor').click();
    await expect(page.locator('#texteditor')).toBeHidden();
  });
}
export { test_editor };
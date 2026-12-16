import { expect } from '@playwright/test';

export async function runLadeDatenTest(page) {
  await page.getByRole('button', { name: 'Lade Daten' }).click();
  await expect(page.locator('#id-menubar-message')).toHaveText(
    'File loaded: briefe-test.json!  Content 2 letters.'
  );
  await expect(page.locator('#grid .card')).toHaveCount(2);
}

export async function runFilter2026Test(page) {
  await page.getByRole('button', { name: 'Lade Daten' }).click();
  await page.locator('#id-sidebar a', { hasText: '2026' }).click();
  await expect(page.locator('#grid .card')).toHaveCount(1);
  await expect(page.locator('#grid .card h3')).toHaveText('Stromrechnung');
}
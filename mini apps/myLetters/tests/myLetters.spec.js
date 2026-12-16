import { expect, test } from '@playwright/test';
import { openLettersApp } from './myLetters.helpers.js';
import { test_editor } from './test_editor.js';
import { runLadeDatenTest, runFilter2026Test } from './myLetters.flows.js';

test.beforeEach(async ({ page }) => {
  await openLettersApp(page);
});

test_editor()

test('Test 1: Daten laden', async ({ page }) => {
  await runLadeDatenTest(page);
});

test('Test 2: Nach 2026 filtern', async ({ page }) => {
  await runFilter2026Test(page);
});

test('Karten öffnen Metadaten und den passenden PDF-Link', async ({ page }) => {
  const pdfLink = page.locator('#open-brief');
  await expect(pdfLink).toBeHidden();
  await page.getByRole('button', { name: 'Lade Daten' }).click();

  const firstCard = page.locator('#grid .card').first();
  await firstCard.click();
  await expect(firstCard).toHaveClass(/active/);
  await expect(page.locator('[data-field="titel"]')).toHaveValue('Mietvertrag');
  await expect(pdfLink).toBeVisible();
  await expect(pdfLink).toHaveAttribute('href', '2025/miet.pdf');
  await expect(pdfLink).toHaveAttribute('target', '_blank');
  await expect(firstCard.locator('a')).toHaveCount(0);

  const secondCard = page.locator('#grid .card').nth(1);
  await secondCard.focus();
  await page.keyboard.press('Enter');
  await expect(secondCard).toHaveClass(/active/);
  await expect(firstCard).not.toHaveClass(/active/);
  await expect(page.locator('[data-field="titel"]')).toHaveValue('Stromrechnung');
  await expect(pdfLink).toHaveAttribute('href', '2026/strom.pdf');

  await page.getByRole('button', { name: 'Lade Daten' }).click();
  await expect(pdfLink).toBeHidden();
  await expect(page.locator('[data-field="titel"]')).toHaveCount(0);
});

test('Karten funktionieren nach dem Schließen des Texteditors', async ({ page }) => {
  await page.getByRole('button', { name: 'Lade Daten' }).click();
  await page.locator('#id-btn-texteditor').click();
  await page.locator('#id-btn-texteditor').click();
  await page.locator('#grid .card').first().click();
  await expect(page.locator('[data-field="titel"]')).toHaveValue('Mietvertrag');
  await expect(page.locator('#open-brief')).toHaveAttribute('href', '2025/miet.pdf');
});

test('Ohne Dateipfad wird kein PDF-Link angezeigt', async ({ page }) => {
  await openLettersApp(page, [{ titel: 'Ohne PDF', year: '2025' }]);
  await page.getByRole('button', { name: 'Lade Daten' }).click();
  await page.locator('#grid .card').click();
  await expect(page.locator('[data-field="titel"]')).toHaveValue('Ohne PDF');
  await expect(page.locator('#open-brief')).toBeHidden();
});
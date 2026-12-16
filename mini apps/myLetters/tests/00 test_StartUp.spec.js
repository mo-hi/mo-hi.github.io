import { expect, test } from '@playwright/test';
import { openLettersApp } from './myLetters.helpers.js';

test('test sidebar structure', async ({ page }) => {
  await openLettersApp(page);

  const sidebar = page.locator('#id-sidebar > nav.sidebar.nav-style-arrow-E');
  const sidebarTop = sidebar.locator(':scope > .sidebar-top');
  const sidebarBottom = sidebar.locator(':scope > .sidebar-bottom');

  await expect(sidebar).toBeVisible();
  await expect(sidebarTop).toBeVisible();
  await expect(sidebarTop.locator(':scope > .drop.click-toggle > a'))
    .toHaveText(['name', 'path', 'description', 'tags']);

  await expect(sidebarBottom).toBeVisible();
  await expect(sidebarBottom.locator(':scope > .btn')).toHaveText('Einstellungen');

  await page.getByRole('button', { name: 'Lade Daten' }).click();
  await expect(sidebarTop.locator(':scope > .drop.click-toggle').first()).toBeVisible();
});

test('test menubar structure', async ({ page }) => {
  await openLettersApp(page);

  const menubar = page.locator('#id-menubar');
  const nav = menubar.locator(':scope > nav');
  const sections = nav.locator(':scope > div');

  await expect(nav).toBeVisible();
  await expect(sections).toHaveCount(3);
  await expect(sections.nth(0)).toHaveText('DOKUMENTE');
  await expect(sections.nth(1).locator(':scope > #id-btn-texteditor.btn'))
    .toHaveText('Texteditor');

  const actionButtons = sections.nth(2).locator(':scope > button');
  await expect(actionButtons).toHaveText(['Lade Daten', 'Speichere Daten']);
  await expect(actionButtons.nth(0)).toHaveAttribute('type', 'button');
  await expect(actionButtons.nth(1)).toHaveAttribute('type', 'button');
  await expect(actionButtons.nth(1)).toHaveClass(/not-available/);
});

test('test content area structure', async ({ page }) => {
  await openLettersApp(page);

  const contentArea = page.locator('#id-content');
  const content = contentArea.locator(':scope > #id-content-content');
  const grid = content.locator(':scope > #id-grid');

  await expect(contentArea).toBeVisible();

  await expect(grid).toBeVisible();
  await expect(cards).toHaveCount(1);
});
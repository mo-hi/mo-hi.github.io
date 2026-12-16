import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function localPageUrl(...relativeSegments) {
  return pathToFileURL(path.resolve(process.cwd(), ...relativeSegments)).href;
}

export const SAMPLE_BRIEFE = [
  { titel: 'Mietvertrag', date: '2025-03-10', year: '2025', kategorie: 'Vertrag', pfad: '2025/miet.pdf' },
  { titel: 'Stromrechnung', date: '2026-01-15', year: '2026', kategorie: 'Rechnung', pfad: '2026/strom.pdf' },
];

export async function openLettersApp(page, briefe = SAMPLE_BRIEFE) {
  await page.addInitScript((data) => {
    const jsonText = JSON.stringify(data);
    window.showOpenFilePicker = async () => [
      {
        name: 'briefe-test.json',
        getFile: async () => new File([jsonText], 'briefe-test.json', { type: 'application/json' }),
      },
    ];
  }, briefe);

  await page.goto(localPageUrl('mini apps', 'myLetters', 'myLetters.html'));
}

import fs from 'fs';
import path from 'path';

import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const templatePath = path.join(__dirname, 'svg-master-template.html');
const svgDir = path.join(__dirname, "svgs");
const outputPath = path.join(__dirname, 'svg-master.html');

try {
  const template = fs.readFileSync(templatePath, 'utf8');

  const files = fs.readdirSync(svgDir).filter(file => {
    return file.startsWith('svg-') && file !== 'svg-master-template.html' && (file.endsWith('.html') || file.endsWith('.svg'));
  });

  let hiddenSvgDefs = '';
  let cardsHtml = '';

  files.forEach(file => {
    const filePath = path.join(svgDir, file);
    const stats = fs.statSync(filePath);
    const fileSizeKB = (stats.size / 1024).toFixed(1) + ' KB';
    
    const content = fs.readFileSync(filePath, 'utf8');

    let symbolId = '';
    const idMatch = content.match(/id="([^"]+)"/);
    if (idMatch) {
      symbolId = idMatch[1];
    }

    const base64Code = Buffer.from(content).toString('base64');

    hiddenSvgDefs += `\n  ${content}`;

    cardsHtml += `
      <div class="card" data-symbol-id="${symbolId}" data-code="${base64Code}" onclick="selectCard(this)">
        <div class="preview-box">
          <svg>
            <use href="#${symbolId}"></use>
          </svg>
        </div>
        <div class="meta">
          <div class="filename">${file}</div>
          <div>Größe: ${fileSizeKB}</div>
          <div style="font-size: 0.75rem; color: #64748b;">ID: #${symbolId}</div>
        </div>
      </div>
    `;
  });

  let finalHtml = template.replace('{{HIDDEN_SVG_DEFS}}', hiddenSvgDefs);
  finalHtml = finalHtml.replace('{{ICON_CARDS}}', cardsHtml);

  fs.writeFileSync(outputPath, finalHtml, 'utf8');
  console.log(`✅ Erfolgreich gebaut: ${files.length} Icons mit Live-Sync integriert!`);

} catch (err) {
  console.error('❌ Fehler beim Build-Prozess:', err);
}
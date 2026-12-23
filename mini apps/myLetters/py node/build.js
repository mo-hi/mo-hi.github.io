import fs from 'fs';
import path from 'path';
import { PurgeCSS } from 'purgecss';

// Get the directory of the current build.js file. Node.js standard way
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// DEFINE PATHS FOR
// html
const templatePath = path.join(__dirname, '../template_myLetters.html');
const menubarPath = path.join(__dirname, '../html/menubar.html');
const sidebarPath = path.join(__dirname, '../html/sidebar.html');
const contentPath = path.join(__dirname, '../html/content.html');
const propertiesPath = path.join(__dirname, '../html/properties.html');
const outputPath = path.join(__dirname, '../myLetters.html');

//svg folder path
const svgFolderPath = path.join(__dirname, '../svg/svgs');

//css
const cssPaths = [
    'C:/git/mo-hi.github.io/basis/css/colors.css',
    'C:/git/mo-hi.github.io/basis/css/buttons.css',
    'C:/git/mo-hi.github.io/basis/css/popup.css',
    'C:/git/mo-hi.github.io/navbar/css/nav.css',
    path.join(__dirname, '../css/buttons.css'),
    path.join(__dirname, '../css/cards.css'),
    path.join(__dirname, '../css/colors.css'),
    path.join(__dirname, '../css/root.css'),
    path.join(__dirname, '../css/layout.css'),
    path.join(__dirname, '../css/style.css'),
    path.join(__dirname, '../css/sidebar.css'),
    path.join(__dirname, '../css/properties.css'),

    path.join(__dirname, '../css/navPlus.css')
]

// js
const jsPaths = [
    path.join(__dirname, '../js/global.js'),
    'C:/git/mo-hi.github.io/basis/js/clsBasis_popup.js',
    'C:/git/mo-hi.github.io/basis/js/proto_Collection.js',
    path.join(__dirname, '../js/buttons menu.js'),
    path.join(__dirname, '../js/buttons properties.js'),
    path.join(__dirname, '../js/click Sidebar.js'),
    path.join(__dirname, '../js/clsCONTENT.js'),
    path.join(__dirname, '../js/clsEDITOR.js'),
    path.join(__dirname, '../js/clsMENU.js'),
    path.join(__dirname, '../js/clsHelper.js'),

    path.join(__dirname, '../js/renderMenubar.js'),
    path.join(__dirname, '../js/renderContent.js'),
    path.join(__dirname, '../js/renderProperties.js'),
    path.join(__dirname, '../js/renderSidebar.js'),

    path.join(__dirname, '../js/startUp.js')
]

const PURGECSS_ACTIVE = false


try {
    // Read template files
    let template = fs.readFileSync(templatePath, 'utf8');

    //HTML
    const menubarHTML = fs.readFileSync(menubarPath, 'utf8');
    template = template.replace('<!-- PLACEHOLDER MENUBAR NODE JS-->', menubarHTML);

    const sidebarHTML = fs.readFileSync(sidebarPath, 'utf8');
    template = template.replace('<!-- PLACEHOLDER SIDEBAR NODE JS-->', sidebarHTML);

    const contentHTML = fs.readFileSync(contentPath, 'utf8');
    template = template.replace('<!-- PLACEHOLDER CONTENT NODE JS-->', contentHTML);

    const propertiesHTML = fs.readFileSync(propertiesPath, 'utf8');
    template = template.replace('<!-- PLACEHOLDER PROPERTIES NODE JS-->', propertiesHTML);

    // SVG
    const svgFiles = fs.readdirSync(svgFolderPath);
    let svgContent = '';
    for (let file of svgFiles) {
        svgContent += fs.readFileSync(path.join(svgFolderPath, file), 'utf8') + '\n';
    }
    template = template.replace('<!-- PLACEHOLDER SVG NODE JS-->', svgContent);


    // CSS
    let cssString = '';

    for (let path of cssPaths) {
        cssString += `/* ${path} */\n`;
        cssString += fs.readFileSync(path, 'utf8') + '\n';
    }

    //PurgeCSS anwenden: Nur genutzte CSS-Regeln & Farben behalten
    if (PURGECSS_ACTIVE) {
        const purgeCSSResults = await new PurgeCSS().purge({
            content: [
                { raw: template, extension: 'html' }
            ],
            css: [{ raw: cssString }],
            variables: true, // color variables
        });
        template = template.replace('<!-- PLACEHOLDER CSS NODE JS-->', `<style>\n${purgeCSSResults[0].css}\n</style>`);
    } else {
        template = template.replace('<!-- PLACEHOLDER CSS NODE JS-->', `<style>\n${cssString}\n</style>`);
    }

    //JS 
    // Nur JavaScript-Dateien aus dem node css-Ordner einfügen
    let scriptString = '';
    for (let path of jsPaths) {
        scriptString += fs.readFileSync(path, 'utf8') + '\n';
    }

    template = template.replace('<!-- PLACEHOLDER JS NODE JS-->', `<script>\n${scriptString}\n</script>`);
    fs.writeFileSync(outputPath, template);


    console.log('✅ myLetters.html was generated successfully!');
} catch (error) {
    console.error('❌ Error building myLetters.html:', error);
}
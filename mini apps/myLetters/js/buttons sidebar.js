function renderTexteditor() {
    if (TEXTEDITOR_OPEN) {
        closeTexteditor();
    } else {
        openTexteditor();
    }
}

function closeTexteditor() {
    TEXTEDITOR_OPEN = false;
    document.getElementById('id-content-content').replaceChildren(REMEMBERED_CONTENT);
    document.getElementById('id-btn-texteditor').innerText = 'Texteditor';
    document.getElementById('id-btn-texteditor').style.setProperty('--btn-color', 'var(--color-green-600)');
}

function openTexteditor() {
    TEXTEDITOR_OPEN = true;
    let content = document.getElementById('id-content-content');
    let editorWrapper = document.getElementById('texteditor-wrapper');
    if (editorWrapper) return;

    REMEMBERED_CONTENT = document.createDocumentFragment();
    while (content.firstChild) REMEMBERED_CONTENT.appendChild(content.firstChild);
    content.style = 'height: 90vh;';

    editorWrapper = document.createElement('div');
    editorWrapper.id = 'texteditor-wrapper';
    editorWrapper.style.display = 'flex';
    editorWrapper.style.flexDirection = 'column';
    editorWrapper.style.height = 'calc(100% - 90px)';

    const textarea = document.createElement('textarea');
    textarea.id = 'briefe-json-editor';
    textarea.style.width = '100%';
    textarea.style.flex = '1';
    textarea.style.minHeight = '420px';
    textarea.style.padding = '14px';
    textarea.style.fontFamily = 'Consolas, Monaco, "Courier New", monospace';
    textarea.style.fontSize = '14px';
    textarea.style.lineHeight = '1.5';
    textarea.style.boxSizing = 'border-box';
    textarea.style.resize = 'vertical';

    editorWrapper.appendChild(textarea);
    content.appendChild(editorWrapper);

    // Aktuellen Stand von MEINE_BRIEFE einsetzen
    textarea.value = JSON.stringify(MEINE_BRIEFE ?? [], null, 2);

    document.getElementById('id-btn-texteditor').innerText = 'Close Texteditor';
    document.getElementById('id-btn-texteditor').style.setProperty('--btn-color', 'var(--color-red-600)');
}
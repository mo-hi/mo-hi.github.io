function renderTexteditor() {
    let content = document.getElementById('id-content-content');
    let editorWrapper = document.getElementById('texteditor-wrapper');
    if (editorWrapper) return;

    content.innerHTML = ''; // Vorherigen Inhalt leeren
    content.style = 'height: 90vh;';

    // Editor-Container beim ersten Klick erzeugen
    if (!editorWrapper) {
        editorWrapper = document.createElement('div');
        editorWrapper.id = 'texteditor-wrapper';
        editorWrapper.style.display = 'flex';
        editorWrapper.style.flexDirection = 'column';
        editorWrapper.style.gap = '12px';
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

        const actions = document.createElement('div');
        actions.style.display = 'flex';
        actions.style.gap = '10px';

        const applyBtn = document.createElement('button');
        applyBtn.type = 'button';
        applyBtn.textContent = 'In MEINE_BRIEFE übernehmen';
        applyBtn.onclick = () => {
            try {
                const parsed = JSON.parse(textarea.value);
                if (!Array.isArray(parsed)) {
                    throw new Error('JSON muss ein Array sein.');
                }
                MEINE_BRIEFE = parsed.map((brief, idx) => ({ ...brief, index: idx }));
                editorWrapper.style.display = 'none';
                if (content) content.style.display = '';
                renderBriefe(MEINE_BRIEFE);
                if (window.clsMENU?.showMessage) {
                    clsMENU.showMessage('Texteditor-Änderungen in MEINE_BRIEFE übernommen.');
                }
            } catch (err) {
                alert('Ungültiges JSON: ' + err.message);
            }
        };

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.textContent = 'Schließen';
        closeBtn.onclick = () => {
            editorWrapper.style.display = 'none';
            if (content) content.style.display = '';
        };

        actions.append(applyBtn, closeBtn);
        editorWrapper.append(textarea, actions);
        content.appendChild(editorWrapper);
    }

    // Immer den aktuellen Stand von MEINE_BRIEFE einsetzen
    const textarea = document.getElementById('briefe-json-editor');
    textarea.value = JSON.stringify(MEINE_BRIEFE ?? [], null, 2);
    editorWrapper.style.display = 'flex';
}
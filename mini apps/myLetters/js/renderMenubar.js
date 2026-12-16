function renderMenubar() {
    // Your rendering logic for the menubar goes here
    if (PAGE_MODUS === PAGE_MODI.TEXTEDITOR) {
        document.getElementById('id-btn-texteditor').innerText = 'Close Texteditor';
        document.getElementById('id-btn-texteditor').style.setProperty('--btn-color', 'var(--color-red-600)');

    }

    if (PAGE_MODUS === PAGE_MODI.DOCUMENTS) {
        document.getElementById('id-btn-texteditor').innerText = 'Texteditor';
        document.getElementById('id-btn-texteditor').style.setProperty('--btn-color', 'var(--color-green-600)');
    }
}
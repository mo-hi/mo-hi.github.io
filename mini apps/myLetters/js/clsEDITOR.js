class clsEDITOR {
    constructor() {
        this.textarea = null;
    }
}

clsEDITOR.show = function () {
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
    this.textarea = textarea;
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

    // Aktuellen Stand von MEINE_ITEMS einsetzen
    textarea.value = JSON.stringify(MEINE_ITEMS ?? [], null, 2);

    document.getElementById('id-btn-texteditor').innerText = 'Close Texteditor';
    document.getElementById('id-btn-texteditor').style.setProperty('--btn-color', 'var(--color-red-600)');
}

clsEDITOR.close = function () {
    let content = document.getElementById('id-content-content');
    let editorWrapper = document.getElementById('texteditor-wrapper');
    if (editorWrapper) content.removeChild(editorWrapper);
    content.style = '';
    while (REMEMBERED_CONTENT.firstChild) content.appendChild(REMEMBERED_CONTENT.firstChild);

    document.getElementById('id-btn-texteditor').innerText = 'Texteditor';
    document.getElementById('id-btn-texteditor').style.setProperty('--btn-color', 'var(--color-green-600)');
}

clsEDITOR.addItem = function () {
    let currentValue = this.textarea?.value;
    let newJSON = [];

    if (!this.isValidJSON()) return;

    currentJSON = JSON.parse(currentValue ?? '[]');
    if (!Array.isArray(currentJSON)) throw new Error('text is not an array');
    for (let item of currentJSON) {
        newJSON.push(item);
    }

    // Collect all unique keys from the existing items in the JSON array
    const keys = new Set();
    newJSON.forEach(item => {
        Object.keys(item).forEach(key => keys.add(key));
    });
    let newItem = {};
    for (let key of keys) {
        newItem[key] = key;
    }

    newJSON.push(newItem);

    this.textarea.value = JSON.stringify(newJSON, null, 2);
}

clsEDITOR.addKey = function (key) {
    let currentValue = this.textarea?.value;
    let newJSON = [];

    if (!this.isValidJSON()) return;

    currentJSON = JSON.parse(currentValue ?? '[]');
    for (let item of currentJSON) {
        newJSON.push(item);
    }

    for (let item of newJSON) {
        if (!(key in item)) {
            item[key] = key;
        }
    }

    this.textarea.value = JSON.stringify(newJSON, null, 2);
}

clsEDITOR.renameKey = function (oldKey, newKey) {
    let currentValue = this.textarea?.value;
    let newJSON = [];

    if (!this.isValidJSON()) return;

    currentJSON = JSON.parse(currentValue ?? '[]');
    for (let item of currentJSON) {
        newJSON.push(item);
    }

    for (let item of newJSON) {
        if (oldKey in item) {
            item[newKey] = item[oldKey];
            delete item[oldKey];
        }
    }

    this.textarea.value = JSON.stringify(newJSON, null, 2);
}

clsEDITOR.deleteKey = function (key) {
    let currentValue = this.textarea?.value;
    let newJSON = [];

    if (!this.isValidJSON()) return;

    currentJSON = JSON.parse(currentValue ?? '[]');
    for (let item of currentJSON) {
        newJSON.push(item);
    }

    for (let item of newJSON) {
        if (key in item) {
            delete item[key];
        }
    }

    this.textarea.value = JSON.stringify(newJSON, null, 2);
}   


clsEDITOR.isValidJSON = function () {
    let currentValue = this.textarea?.value;
    try {
        let currentJSON = JSON.parse(currentValue ?? '[]');
        if (!Array.isArray(currentJSON)) throw new Error('text is not an array');
        return true;
    } catch (e) {
        clsBasis.popup('Invalid JSON in editor ', e.message);
        return false; // Stop execution if JSON is invalid
    }
}
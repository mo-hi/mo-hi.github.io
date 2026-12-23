class clsEDITOR {
    static content = clsCONTENT.content;

    static wrapperId = 'id-texteditor-wrapper';
    static textarea = null;
}

clsEDITOR.SaveValue = function () {
    if (!clsEDITOR.isValidJSON()) return;
    MEINE_ITEMS = JSON.parse(clsEDITOR.textarea?.value ?? '[]');
}

clsEDITOR.show = function () {
    let content = clsEDITOR.content;
    content.innerHTML = ''

    const editorWrapper = document.createElement('div');
    editorWrapper.id = clsEDITOR.wrapperId;
    editorWrapper.style.display = 'flex';
    editorWrapper.style.flexDirection = 'column';
    editorWrapper.style.height = '75vh';

    const textarea = document.createElement('textarea');
    clsEDITOR.textarea = textarea;
    textarea.id = 'briefe-json-editor';
    textarea.style.width = '100%';
    textarea.style.height = '100%';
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

clsEDITOR.addItem = function () {
    if (PAGE_MODUS == PAGE_MODI.TEXTEDITOR) {
        clsEDITOR.addItem_TEXTEDITOR();
    }

    if (PAGE_MODUS == PAGE_MODI.DOCUMENTS) {
        clsEDITOR.addItem_DOCUMENTS();
    }
}


clsEDITOR.addItem_TEXTEDITOR = function () {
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

clsEDITOR.addItem_DOCUMENTS = function (i) {
    // Implement the logic for adding an item in DOCUMENTS mode here
    const keys = new Set();
    MEINE_ITEMS.forEach(item => {
        Object.keys(item).forEach(key => keys.add(key));
    });

    let newItem = {};
    for (let key of keys) {
        newItem[key] = key;
    }
    MEINE_ITEMS.push(newItem);
};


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

clsEDITOR.orderKeysToFirst = function () {
    let currentValue = this.textarea?.value;
    if (!this.isValidJSON()) return;

    let currentJSON = JSON.parse(currentValue ?? '[]');
    let firstItem = currentJSON[0];
    const keysSorted = Object.keys(firstItem);

    let newJSON = [];
    for (let item of currentJSON) {
        let newItem = {};
        for (let key of keysSorted) {
            newItem[key] = item[key] ?? key;
        }
        // we have to ensure all keys from the first item are present in the new item
        let keysOfTheCurrentItem = Object.keys(item);
        for (let key of keysOfTheCurrentItem) {
            if (!(key in newItem)) {
                newItem[key] = item[key];
            }
        }
        newJSON.push(newItem);
    }

    this.textarea.value = JSON.stringify(newJSON, null, 2);
}

clsEDITOR.renameKey = function (oldKey, newKey) {
    let currentValue = this.textarea?.value;
    let newJSON = [];

    if (!this.isValidJSON()) return;

    let currentJSON = JSON.parse(currentValue ?? '[]');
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

    let currentJSON = JSON.parse(currentValue ?? '[]');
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
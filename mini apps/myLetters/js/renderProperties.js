function getRowsForProperty(key, value) {
    const estimatedCharsPerRow = 50;
    const maxRows = 5;

    const ThreeRowProperties = ['description', 'thumb'];
    if (ThreeRowProperties.includes(key.toLowerCase())) return 3;

    let returnValue = 1;
    if (typeof value === 'string' && (value.includes('\n'))) returnValue += value.split('\n').length - 1;
    if (typeof value === 'string' && value.length > estimatedCharsPerRow) returnValue += Math.floor(value.length / estimatedCharsPerRow);
    return Math.min(returnValue, maxRows);
}

function isPropertyReadonly(key) {
    const readonlyProperties = ['id', 'index'];
    return readonlyProperties.includes(key.toLowerCase());
}

function isIgnoreKey(key) {
    // const ignoreKeys = ['id', 'index', 'thumb'];
    const ignoreKeys = []
    return ignoreKeys.includes(key.toLowerCase());
}

/**
 * Renders all properties of a brief/file object dynamically
 * @param {Object} brief - The brief/file object containing properties
 * @returns {string} HTML string with all properties rendered
 */
function renderProperties() {
    const propertiesContent = document.getElementById('id-properties-content');
    propertiesContent.innerHTML = '';
    const Button_openDocument = document.getElementById('btn-open-document');
    Button_openDocument.removeAttribute('href');
    Button_openDocument.hidden = true;
    
    if (!ACTIVE_ITEM || typeof ACTIVE_ITEM !== 'object') {
        return;
    }

    if (Object.keys(ACTIVE_ITEM).includes('path') && ACTIVE_ITEM.path.includes('.')) {
        Button_openDocument.hidden = false;
        Button_openDocument.setAttribute('href', ACTIVE_ITEM.path);
    }


    let html = '';

    // Iterate through all properties of the brief object
    for (const [key, value] of Object.entries(ACTIVE_ITEM)) {
        if (isIgnoreKey(key)) continue;

        const rows = getRowsForProperty(key, value);
        const readonly = isPropertyReadonly(key);
        const readonlyAttr = readonly ? 'readonly' : '';
        const readonlyStyle = readonly ? 'background-color: #f3f4f6;' : '';
        const displayKey = key.charAt(0).toUpperCase() + key.slice(1); // Capitalize first letter
        const isPredefinedKey = MEINE_PREDEFINED_KEYS.includes(key);

        html += `
    <!-- ${displayKey} -->
    <div id="id-properties-${key}" class="form-group">
        <label class="${isPredefinedKey ? 'preDefinedKey' : ''}">${displayKey}</label>
        <textarea class="prop-input" data-field="${key}" rows="${rows}" style="${readonlyStyle} " ${readonlyAttr}>${value || ''}</textarea>
    </div>
`;
    }

    // Add save button
    html += `
    <!-- Save Button -->
    <button id="save-props" onclick="saveProperties()">Änderungen speichern</button>`;

    propertiesContent.innerHTML = html;
}
function getRowsForProperty(key) {
    const multiRowProperties = ['titel', 'pfad', 'beschreibung', 'inhalt', 'text', 'content', 'body'];
    return multiRowProperties.includes(key.toLowerCase()) ? 2 : 1;
}

function isPropertyReadonly(key) {
    const readonlyProperties = ['pfad', 'path', 'id', 'index'];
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

    if (!ACTIVE_ITEM || typeof ACTIVE_ITEM !== 'object') {
        return;}

    Button_openDocument.hidden = true;
    if (Object.keys(ACTIVE_ITEM).includes('pfad')) {
        Button_openDocument.hidden = false;
        Button_openDocument.setAttribute('href', ACTIVE_ITEM.pfad);
    }
    

    let html = '';

    // Iterate through all properties of the brief object
    for (const [key, value] of Object.entries(ACTIVE_ITEM)) {
        if (isIgnoreKey(key)) continue;

        const rows = getRowsForProperty(key);
        const readonly = isPropertyReadonly(key);
        const readonlyAttr = readonly ? 'readonly' : '';
        const readonlyStyle = readonly ? 'background-color: #f3f4f6;' : '';
        const displayKey = key.charAt(0).toUpperCase() + key.slice(1); // Capitalize first letter

        html += `
    <!-- ${displayKey} -->
    <div id="id-properties-${key}" class="form-group">
        <label>${displayKey}</label>
        <textarea class="prop-input" data-field="${key}" rows="${rows}" style="${readonlyStyle}" ${readonlyAttr}>${value || ''}</textarea>
    </div>
`;
    }

    // Add save button
    html += `
    <!-- Save Button -->
    <button id="save-props" onclick="saveProperties()">Änderungen speichern</button>`;

    propertiesContent.innerHTML = html;
}
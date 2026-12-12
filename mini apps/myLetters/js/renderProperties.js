function getRowsForProperty(key) {
    const multiRowProperties = ['titel', 'pfad', 'beschreibung', 'inhalt', 'text', 'content', 'body'];
    return multiRowProperties.includes(key.toLowerCase()) ? 2 : 1;
}

function isPropertyReadonly(key) {
    const readonlyProperties = ['pfad', 'path', 'id', 'index'];
    return readonlyProperties.includes(key.toLowerCase());
}

function isIgnoreKey(key) {
    const ignoreKeys = ['id', 'index', 'thumb'];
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

    const openBrief = document.getElementById('open-brief');
    openBrief.hidden = true;
    openBrief.removeAttribute('href');

    if (!ACTIVE_BRIEF || typeof ACTIVE_BRIEF !== 'object' || !Object.keys(ACTIVE_BRIEF).includes('pfad')) {
        return;
    }

    openBrief.hidden = false;
    openBrief.setAttribute('href', ACTIVE_BRIEF.pfad);

    let html = '';

    // Iterate through all properties of the brief object
    for (const [key, value] of Object.entries(ACTIVE_BRIEF)) {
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
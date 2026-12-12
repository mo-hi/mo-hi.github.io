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
function renderProperties(brief) {
    const propertiesContent = document.getElementById('id-properties-content');
    const openBrief = document.getElementById('open-brief');
    propertiesContent.innerHTML = ''; // Vorherigen Inhalt leeren

    if (!brief || typeof brief !== 'object') {
        openBrief.hidden = true;
        openBrief.removeAttribute('href');
        return '<p>No data available</p>';
    }

    openBrief.hidden = !brief.pfad;
    if (brief.pfad) {
        openBrief.setAttribute('href', brief.pfad);
    } else {
        openBrief.removeAttribute('href');
    }

    let html = '';

    // Iterate through all properties of the brief object
    for (const [key, value] of Object.entries(brief)) {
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
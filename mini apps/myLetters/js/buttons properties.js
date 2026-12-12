function saveProperties() {
    const propContainer = document.getElementById('id-properties');

    const inputs = propContainer.querySelectorAll('.prop-input');
    
    inputs.forEach(input => {
        const fieldHTML = input.getAttribute('data-field');
        const fieldJSON = fieldHTMLToJSON(fieldHTML);
        MEINE_BRIEFE[ACTIVE_BRIEF.index][fieldJSON] = input.value; // Aktualisiert das Objekt im Speicher
    });

    clsCONTENT.briefHasChanged(ACTIVE_BRIEF.index);

    renderBriefe(MEINE_BRIEFE)
    renderSidebar();
}

function fieldHTMLToJSON(fieldHTML) {
    switch (fieldHTML) {
        case 'titel':
            return 'titel';
        case 'datum':
            return 'date';
        case 'pfad':
            return 'pfad';
        default:
            return fieldHTML;
    }
}
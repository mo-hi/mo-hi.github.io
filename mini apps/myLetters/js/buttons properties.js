function saveProperties() {
    const propContainer = document.getElementById('id-properties');
    const activeBrief = clsCONTENT.getActiveBrief();

    const inputs = propContainer.querySelectorAll('.prop-input');
    
    inputs.forEach(input => {
        const fieldHTML = input.getAttribute('data-field');
        const fieldJSON = fieldHTMLToJSON(fieldHTML);
        MEINE_BRIEFE[activeBrief.index][fieldJSON] = input.value; // Aktualisiert das Objekt im Speicher
    });

    clsCONTENT.briefHasChanged(activeBrief.index);

    renderBriefe(MEINE_BRIEFE)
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
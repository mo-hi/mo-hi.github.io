function saveProperties() {
    if (ACTIVE_ITEM == null) return
    const propContainer = document.getElementById('id-properties');
    const inputs = propContainer.querySelectorAll('.prop-input');
    
    inputs.forEach(input => {
        const field = input.getAttribute('data-field');
        ACTIVE_ITEM[field] = input.value; // Aktualisiert das Objekt im Speicher
    });

    clsCONTENT.briefHasChanged(ACTIVE_ITEM);

    renderContent(MEINE_ITEMS)
    renderSidebar();
}
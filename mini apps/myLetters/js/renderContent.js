function renderContent() {
    const content = document.getElementById('id-content-content');
    content.innerHTML = ''; // Vorherigen Inhalt leeren

    if (PAGE_MODUS === PAGE_MODI.TEXTEDITOR) {
        clsEDITOR.show();
        return;
    }
    if (PAGE_MODUS !== PAGE_MODI.DOCUMENTS) return;

    const grid = document.createElement('div');
    grid.id = 'grid';
    content.appendChild(grid);
    if (MEINE_ITEMS.length === 0) {
        grid.innerHTML = '<div class="empty-state">Keine Dokumente in der JSON gefunden.</div>';
        return;
    }

    MEINE_ITEMS.forEach((brief) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('role', 'button');
        card.tabIndex = 0;

        card.dataset.index = brief.index;
        if (Items_Changed.includes(brief.index)) {
            card.classList.add('changed');
        }

        card.innerHTML = `
            <div class="preview-container">
                <svg class="svg-brief" width="80" height="100">
                    <use href="#icon-brief" />
                </svg>
            </div>
            <div class="info">
                <div class="brief-header">
                    <h3>${brief.name || 'Unbenannt'}</h3>
                    <p>${brief.date || 'dd mm yyyy'}</p>
                </div>
                <div class="brief-content">
                    ${brief.description || 'No description'}
                </div>
            </div>
        `;
        card.addEventListener('click', () => openProperties(brief, card));
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openProperties(brief, card);
            }
        });

        grid.appendChild(card);
    });
}

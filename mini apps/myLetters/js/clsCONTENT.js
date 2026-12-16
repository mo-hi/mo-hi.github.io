class clsCONTENT {
    static content = document.getElementById('id-content-content');

    static wrapperID = 'id-grid'
}

clsCONTENT.briefHasChanged = function (index) {
    if (!Briefe_Changed.includes(index)) {
        Briefe_Changed.push(index);
    }
};

clsCONTENT.isBriefChanged = function (index) {
    return Briefe_Changed.includes(index);
};

clsCONTENT.clearChangedBriefe = function () {
    Briefe_Changed = [];
    //  remove the 'changed' class from all cards
    const allCards = document.querySelectorAll('.card');
    allCards.forEach(c => c.classList.remove('changed'));
};

clsCONTENT.setActiveCard = function (item, card) {
    if (PAGE_MODUS != PAGE_MODI.DOCUMENTS) return;

    // set the active item
    ACTIVE_ITEM = item;
    clsHelper.CardSetActiveClass(card);

    renderProperties();
}

clsCONTENT.show = function () {
    clsCONTENT.content.innerHTML = ''

    const grid = document.createElement('div');
    grid.id = clsCONTENT.wrapperID;
    clsCONTENT.content.appendChild(grid);
    if (MEINE_ITEMS.length === 0) {
        grid.innerHTML = '<div class="empty-state">Keine Dokumente in der JSON gefunden.</div>';
        return;
    }

    MEINE_ITEMS.forEach((brief) => {
        // card
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('role', 'button');
        card.tabIndex = 0;

        // tags
        const tags = Array.isArray(brief.tags)
            ? brief.tags
            : typeof brief.tags === 'string'
                ? brief.tags.split(/[,;]/)
                : [];
        const tagMarkup = tags
            .map((tag) => String(tag).trim())
            .filter(Boolean)
            .map((tag) => `<span class="tag">${tag}</span>`)
            .join('');

        // check data type
        const isPdf = typeof brief.path === 'string' && /\.pdf(?:$|[?#])/i.test(brief.path);

        // mark card as changed if necessary
        card.dataset.index = brief.index;
        if (Items_Changed.includes(brief.index)) {
            card.classList.add('changed');
        }



        card.innerHTML = `
            <div class="preview-container">
                <svg class="svg-brief" aria-hidden="true">
                    <use href="#icon-brief" />
                </svg>
            </div>
            <div class="info">
                <div class="brief-header">
                    <h3>${brief.name || 'Unbenannt'}</h3>
                </div>
                <div class="brief-meta">
                    <p>
                        <svg class="calendar-icon" aria-hidden="true" viewBox="0 0 16 16">
                            <rect x="2.25" y="3.5" width="11.5" height="10" rx="1.5"></rect>
                            <path d="M5 2v3M11 2v3M2.5 6.5h11"></path>
                        </svg>
                        ${brief.date || 'dd mm yyyy'}
                    </p>
                    ${isPdf ? '<span class="file-type">PDF</span>' : ''}
                </div>
                <div class="tags">
                    ${tagMarkup}
                </div>
            </div>
        `;
        
        // check if thumbnail exists
        const hasThumbnail = typeof brief.thumb === 'string' && brief.thumb.trim() !== '';

        if (hasThumbnail) {
            const thumbnail = document.createElement('img');
            thumbnail.src = brief.thumb.trim();
            thumbnail.alt = '';
            thumbnail.style.width = '100%';
            thumbnail.style.height = '100%';
            thumbnail.style.objectFit = 'contain';
            card.querySelector('.preview-container .svg-brief').replaceWith(thumbnail);
        }

        card.addEventListener('click', () => clsCONTENT.setActiveCard(brief, card));
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                clsCONTENT.setActiveCard(brief, card);
            }
        });

        grid.appendChild(card);
    });
};
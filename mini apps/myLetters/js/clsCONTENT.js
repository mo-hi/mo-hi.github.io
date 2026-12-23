class clsCONTENT {
    static content = document.getElementById('id-content-content');

    static wrapperID = 'id-grid'
}

clsCONTENT.briefHasChanged = function (index) {
    if (!Items_Changed.includes(index)) {
        Items_Changed.push(index);
    }
};

clsCONTENT.isItemChanged = function (index) {
    return Items_Changed.includes(index);
};

clsCONTENT.clearChangedItems = function () {
    Items_Changed = [];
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

clsCONTENT.createNewItem = function () {
    // Implement the logic for creating a new item here
    clsEDITOR.addItem();
    renderContent();
};

clsCONTENT.show = function () {
    clsCONTENT.content.innerHTML = ''

    const grid = document.createElement('div');
    grid.id = clsCONTENT.wrapperID;
    clsCONTENT.content.appendChild(grid);
    if (MEINE_ITEMS.length === 0) {
        grid.innerHTML = '<div class="empty-state">Keine Dokumente in der JSON gefunden.</div>';
        return;
    }

    for (const item of MEINE_ITEMS) {
        if (clsCONTENT.ItemFilter(item)) continue;
        // card
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('role', 'button');
        card.tabIndex = 0;

        // tags
        let tags = [];
        if (Array.isArray(item.tags) && item.tags.length > 0) {
            tags = item.tags;
        } else if (typeof item.tags === 'string' && item.tags.trim() !== '') {
            tags = item.tags.split(/[,;]/);
        } else if (Array.isArray(item.Tags) && item.Tags.length > 0) {
            tags = item.Tags;
        } else if (typeof item.Tags === 'string' && item.Tags.trim() !== '') {
            tags = item.Tags.split(/[,;]/);
        }

        const normalizedTags = [];
        for (const tag of tags) {
            const normalizedTag = String(tag).trim();
            if (normalizedTag !== '') {
                normalizedTags.push(normalizedTag);
            }
        }

        let tagMarkup = '';
        if (normalizedTags.length === 0) {
            tagMarkup = `<span class="no-tag">-no tags-</span>`;
        } else {
            for (const tag of normalizedTags) {
                tagMarkup += `<span class="tag">${tag}</span>`;
            }
        }


        // check data type
        // const isPdf = typeof item.path === 'string' && /\.pdf(?:$|[?#])/i.test(item.path);
        // ${isPdf ? '<span class="file-type">PDF</span>' : ''}

        // mark card as changed if necessary
        card.dataset.index = item.index;
        if (Items_Changed.includes(item.index)) {
            card.classList.add('changed');
        }

        card.innerHTML = `
            <div class="preview-container">
                <svg class="svg-item" aria-hidden="true">
                    <use href="#icon-brief" />
                </svg>
            </div>
            <div class="info">
                <div class="item-header">
                    <h3>${item.name || 'Unbenannt'}</h3>
                </div>
                <div class="item-meta">
                    <p>
                        <svg class="calendar-icon" aria-hidden="true" viewBox="0 0 16 16">
                            <rect x="2.25" y="3.5" width="11.5" height="10" rx="1.5"></rect>
                            <path d="M5 2v3M11 2v3M2.5 6.5h11"></path>
                        </svg>
                        ${item.date || 'dd mm yyyy'}
                    </p>
                </div>
                <div class="tags">
                    ${tagMarkup}
                </div>
            </div>
        `;

        // check if thumbnail exists
        const hasThumbnail = typeof item.thumb === 'string' &&
            item.thumb.trim() !== '' &&
            (item.thumb.toLowerCase().endsWith('.png') ||
                item.thumb.toLowerCase().endsWith('.jpg') ||
                item.thumb.toLowerCase().endsWith('.jpeg') ||
                item.thumb.toLowerCase().endsWith('.gif'));

        if (hasThumbnail) {
            const thumbnail = document.createElement('img');
            thumbnail.src = item.thumb.trim();
            thumbnail.alt = '';
            thumbnail.style.width = '100%';
            thumbnail.style.height = '100%';
            thumbnail.style.objectFit = 'contain';
            card.querySelector('.preview-container .svg-item').replaceWith(thumbnail);
        }

        card.addEventListener('click', () => clsCONTENT.setActiveCard(item, card));
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                clsCONTENT.setActiveCard(item, card);
            }
        });

        grid.appendChild(card);
    }

    // add a card with a plus symbol for creating new briefs
    const addCard = document.createElement('div');
    addCard.classList.add('card', 'add-card');
    addCard.innerHTML = `
            <div class="preview-container">
                <svg class="svg-item" aria-hidden="true" style="color: var(--color-gray-600);">
                    <use href="#icon-plus" />
                </svg>
            </div>
        `;
    addCard.addEventListener('click', () => clsCONTENT.createNewItem());
    addCard.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            clsCONTENT.createNewItem();
        }
    });
    grid.appendChild(addCard);
};


clsCONTENT.ItemFilter = function (item) {
    // Ignore
    for (const ignoreRule of CONTENT_FILTER.ignore) {
        if (ignoreRule.key && ignoreRule.values.includes(item[ignoreRule.key])) {
            return true;
        }
    }

    // Show only
    for (const showOnlyRule of CONTENT_FILTER.showOnly) {
        if (showOnlyRule.key) {
            let valuesOfItem = item[showOnlyRule.key].split(',').map(v => v.trim());
            // some = logische OR verknüpfung: mindestens ein Wert muss übereinstimmen
            if (!valuesOfItem.some(value => showOnlyRule.values.includes(value))) {
                return true;
            }
        }
    }

    return false;
};

clsCONTENT.setContentFilter = function (filter, key, value) {
    clsCONTENT.clearContentFilter();
    if (filter && key) {
        const rule = { key: key, values: Array.isArray(value) ? value : [value] };
        if (filter === 'ignore') {
            CONTENT_FILTER.ignore.push(rule);
        } else if (filter === 'showOnly') {
            CONTENT_FILTER.showOnly.push(rule);
        }
    }
};

clsCONTENT.clearContentFilter = function () {
    CONTENT_FILTER.ignore = [
        { key: "", values: [] }
    ];
    CONTENT_FILTER.showOnly = [
        { key: "", values: [] }
    ];
};
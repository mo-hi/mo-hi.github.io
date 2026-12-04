function renderBriefe(briefe) {
    const content = document.getElementById('id-content-content');
    content.innerHTML = ''; // Vorherigen Inhalt leeren

    const grid = document.createElement('div');
    grid.id = 'grid';
    content.appendChild(grid);
    if (briefe.length === 0) {
        grid.innerHTML = '<div class="empty-state">Keine Dokumente in der JSON gefunden.</div>';
        return;
    }

    // Kleine Hilfsfunktion, um Kategorien automatisch auf deine CSS-Klassen zu mappen
    function getCategoryClass(kategorie) {
        if (!kategorie) return '';
        const kat = kategorie.toLowerCase();
        if (kat.includes('mahnung') || kat.includes('wichtig')) return 'is-danger';
        if (kat.includes('rechnung') || kat.includes('finanz')) return 'is-success';
        if (kat.includes('versicherung') || kat.includes('vertrag')) return 'is-purple';
        if (kat.includes('info') || kat.includes('werbung')) return 'is-warning';
        return ''; // Fallback (nutzt das Standard-Blau)
    }

    briefe.forEach((brief) => {
        const card = document.createElement('div');
        card.className = 'card';

        card.dataset.index = brief.index;
        if (Briefe_Changed.includes(brief.index)) {
            card.classList.add('changed');
        }

        // Bestimme die Farb-Klasse anhand der Kategorie
        const colorClass = getCategoryClass(brief.kategorie);

        card.innerHTML = `
            <div class="preview-container">
                <svg class="svg-brief ${colorClass}" width="80" height="100">
                    <use href="#icon-brief" />
                </svg>
            </div>
            <div class="info">
                <h3>${brief.titel || 'Unbenannt'}</h3>
                <p>${brief.date || 'Kein Datum'}</p>
                ${brief.kategorie ? `<span class="badge">${brief.kategorie}</span>` : ''}
                
                <!-- Unten in der Karte die Aktions-Buttons -->
                <div class="card-actions">
                    <a href="${brief.pfad}" target="_blank" class="btn-pdf">PDF öffnen</a>
                    <a href="javascript:void(0);" class="btn-props event-listener-button">Properties</a>
                </div>
            </div>
        `;
        // Event-Listener für den Properties-Button (lädt rechts die Meta-Infos)
        const propsButton = card.querySelector('.event-listener-button');
        propsButton.addEventListener('click', (e) => {
            e.stopPropagation(); 
            openProperties(brief, card); 
            clsCONTENT.setActiveCard(card);
        });

        grid.appendChild(card);
    });
}

















// function renderBriefe(briefe) {
//     const grid = document.getElementById('grid');
//     grid.innerHTML = ''; // Vorherigen Inhalt leeren

//     if (briefe.length === 0) {
//         grid.innerHTML = '<div class="empty-state">Keine Dokumente in der JSON gefunden.</div>';
//         return;
//     }

//     briefe.forEach((brief) => {
//         // Kartenelement bauen
//         const card = document.createElement('a');
//         card.className = 'card';
//         card.href = brief.pfad;
//         card.target = '_blank'; // Öffnet PDF in neuem Tab

//         card.innerHTML = `
//           <div class="preview-container">
//             ${brief.thumb
//                 ? `<img src="${brief.thumb}" alt="Vorschau von ${brief.titel || 'Brief'}" loading="lazy">`
//                 : '<span style="color:#9ca3af; font-size:0.8rem;">Keine Vorschau</span>'
//             }
//           </div>
//           <div class="info">
//             <h3>${brief.titel || 'Unbenannt'}</h3>
//             <p>${brief.date || 'Kein Datum'}</p>
//             ${brief.kategorie ? `<span class="badge">${brief.kategorie}</span>` : ''}
//           </div>
//         `;

//         grid.appendChild(card);
//     });
// }
let filePointer = null;
let loadButton = document.querySelector("button[onclick='LadeDaten()']");
let saveButton = document.querySelector("button[onclick='SpeichereDaten()']");

async function LadeDaten() {
    [filePointer] = await window.showOpenFilePicker();
    if (!filePointer) return;

    let file = await filePointer.getFile();
    let content = await file.text();

    // globale Variable für die Briefe setzen
    MEINE_ITEMS = JSON.parse(content);
    ACTIVE_BRIEF = null;
    renderProperties(null);

    // jeder Brief bekommt einen eindeutige Index
    MEINE_ITEMS.forEach((brief, index) => {
        brief.index = index;
    });

    renderContent(MEINE_ITEMS);
    renderSidebar();
    clsNav.Init();    
    clsMENU.showMessage(`File loaded: ${filePointer.name}!  Content ${MEINE_ITEMS.length} letters.`);
    saveButton.classList.remove("not-available");
}

async function SpeichereDaten() {
    if (saveButton.classList.contains("not-available")) return;

    if (!filePointer) {
        clsMENU.showMessage("Please select a file first.");
        return;
    }

    let writable = await filePointer.createWritable();
    writable.write(JSON.stringify(MEINE_ITEMS, null, 2));
    await writable.close();

    clsCONTENT.clearChangedBriefe();

    clsMENU.showMessage(`File saved: ${filePointer.name}`);
}

function renderTexteditor() {
    if (PAGE_MODUS === PAGE_MODI.TEXTEDITOR) {
        PAGE_MODUS = PAGE_MODI.DOCUMENTS;
    } else {
        PAGE_MODUS = PAGE_MODI.TEXTEDITOR;
    }

    renderSidebar();
    renderContent();
    renderProperties();
}

function closeTexteditor() {
    TEXTEDITOR_OPEN = false;
    document.getElementById('id-content-content').replaceChildren(REMEMBERED_CONTENT);
    document.getElementById('id-btn-texteditor').innerText = 'Texteditor';
    document.getElementById('id-btn-texteditor').style.setProperty('--btn-color', 'var(--color-green-600)');
}
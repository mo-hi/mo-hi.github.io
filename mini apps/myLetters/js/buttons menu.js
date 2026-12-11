let filePointer = null;
let loadButton = document.querySelector("button[onclick='LadeDaten()']");
let saveButton = document.querySelector("button[onclick='SpeichereDaten()']");

async function LadeDaten() {
    [filePointer] = await window.showOpenFilePicker();
    if (!filePointer) return;

    let file = await filePointer.getFile();
    let content = await file.text();

    // globale Variable für die Briefe setzen
    MEINE_BRIEFE = JSON.parse(content);

    // jeder Brief bekommt einen eindeutige Index
    MEINE_BRIEFE.forEach((brief, index) => {
        brief.index = index;
    });

    renderBriefe(MEINE_BRIEFE);
    renderSidebar();
    clsNav.Init();    
    clsMENU.showMessage(`File loaded: ${filePointer.name}!  Content ${MEINE_BRIEFE.length} letters.`);
    saveButton.classList.remove("not-available");
}

async function SpeichereDaten() {
    if (saveButton.classList.contains("not-available")) return;

    if (!filePointer) {
        clsMENU.showMessage("Please select a file first.");
        return;
    }

    let writable = await filePointer.createWritable();
    writable.write(JSON.stringify(MEINE_BRIEFE, null, 2));
    await writable.close();

    clsCONTENT.clearChangedBriefe();

    clsMENU.showMessage(`File saved: ${filePointer.name}`);
}



// async function OpenFile() {
//     [filePointer] = await window.showOpenFilePicker();
//     clsMENU.showMessage(`File selected: ${filePointer.name}`);
// }

// async function ReadFile() {
//     if (!filePointer) {
//         clsMENU.showMessage("Please select a file first.");
//         return;
//     }

//     let file = await filePointer.getFile();
//     let content = await file.text();
//     document.getElementById('id-textarea-file-output').value = content;
// }

// async function NewfilePointer() {
//     const options = {
//         suggestedName: 'Super Mario.txt',
//         types: [{
//             description: 'Text documents',
//             accept: { 'text/plain': ['.txt'] },
//         }],
//     };
//     filePointer = await window.showSaveFilePicker(options);
//     clsMENU.showMessage(`File selected: ${filePointer.name}`);
// }

// async function SaveToFile() {
//     if (!filePointer) {
//         clsMENU.showMessage("Please select a file first.");
//         return;
//     }

//     let writable = await filePointer.createWritable();
//     writable.write(document.getElementById('id-textarea-file-output').value);
//     await writable.close();
//     clsMENU.showMessage(`File saved: ${filePointer.name}`);
// }
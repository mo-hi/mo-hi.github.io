function getSidebarCategories(briefe) {
    const valuesByKey = new Map();

    briefe.forEach(brief => {
        Object.entries(brief).forEach(([key, value]) => {
            if (!valuesByKey.has(key)) valuesByKey.set(key, new Set());
            valuesByKey.get(key).add(value);
        });
    });

    return Array.from(valuesByKey, ([name, values]) => ({
        name,
        children: Array.from(values, value => ({ name: value }))
    }));
}

function generateKeyOptions(briefe) {
    const keys = new Set();
    briefe.forEach(brief => {
        Object.keys(brief).forEach(key => keys.add(key));
    });
    return [
        { name: "+ add item" },
        { name: "+ add key" },
        { name: "+ order Keys to 1st" },
        ...["✎ rename", "× delete"].map(name => ({
            name,
            children: Array.from(keys, key => ({ name: key }))
        }))
    ];
}

function SidebarItemClick(category, event) {
    if (PAGE_MODUS == PAGE_MODI.DOCUMENTS) {
        console.log('Ausgewählt:', category.name);
    }

    if (PAGE_MODUS == PAGE_MODI.TEXTEDITOR) {
        _SidebarItemClick_TextEditor(category, event);
    }
}

function _SidebarItemClick_TextEditor(category, event) {
    if (!event.target.dataset.parent) {
        if (category.name.endsWith('+ add item')) {
            clsEDITOR.addItem();
        }

        if (category.name.endsWith('+ add key')) {
            clsBasis.userInput("Add Category", "Please enter the new category name:", (input) => {
                if (input) {
                    clsEDITOR.addKey(input);
                }
            });
        }

        if (category.name.endsWith('+ order Keys to 1st')) {
            clsEDITOR.orderKeysToFirst();
        }
        
    } else {
        if (event.target.dataset.parent.endsWith('rename')) {
            clsBasis.userInput("Rename Category", "Please enter the new category name:", (input) => {
                if (input) {
                    clsEDITOR.renameKey(category.name, input);
                }
            });
        }
        if (event.target.dataset.parent.endsWith('delete')) {
            clsBasis.confirm("Delete Category", "Are you sure you want to delete this category?", (confirmed) => {
                if (confirmed) {
                    clsEDITOR.deleteKey(category.name);
                }
            });
        }
    }
}



function renderSidebar() {
    const sidebar = document.querySelector('.sidebar-top');
    if (!sidebar) return;

    let sidebearcategories = [];
    if (PAGE_MODUS == PAGE_MODI.DOCUMENTS) {
        sidebearcategories = getSidebarCategories(MEINE_ITEMS);
    }

    if (PAGE_MODUS == PAGE_MODI.TEXTEDITOR) {
        sidebearcategories = generateKeyOptions(MEINE_ITEMS);
    }

    // Befüllt die Sidebar und aktiviert automatisch die Dropdown-Klicks
    clsNav.CreateSidebar(sidebar, sidebearcategories, {
        clear: true,
        onItemClick: (category, event) => SidebarItemClick(category, event)
    });
}
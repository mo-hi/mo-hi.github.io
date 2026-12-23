function getSidebarCategories(items) {
    // Collect unique values for each key across all briefs
    const valuesByKey = new Map();
    for (const item of items) {
        for (const [key, value] of Object.entries(item)) {
            if (!valuesByKey.has(key)) 
                valuesByKey.set(key, new Set());

            // Handle 'tags' or 'tag' keys separately by splitting comma-separated values
            if (key.toLowerCase() == 'tags' || key.toLowerCase() == 'tag') {
                let values = value.split(',').map(v => v.trim());
                for (const val of values) {
                    valuesByKey.get(key).add(val);
                }
                continue;
            }

            // everything else, just add the value as is
            valuesByKey.get(key).add(value);
        }
    }
    
    // Remove keys that shouldn't be shown in the sidebar
    for (const key of SIDEBAR_DONT_SHOW_KEYS) {
        valuesByKey.delete(key);
    }

    // Convert the Map to the array structure for the sidebar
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
    const sidebarTop = document.querySelector('.sidebar-top');
    if (!sidebarTop) return;

    let sidebearcategories = [];
    if (PAGE_MODUS == PAGE_MODI.DOCUMENTS) {
        sidebearcategories = getSidebarCategories(MEINE_ITEMS);
    }

    if (PAGE_MODUS == PAGE_MODI.TEXTEDITOR) {
        sidebearcategories = generateKeyOptions(MEINE_ITEMS);
    }

    // Befüllt die Sidebar und aktiviert automatisch die Dropdown-Klicks
    clsNav.CreateSidebar(sidebarTop, sidebearcategories, {
        clear: true,
        onItemClick: (category, event) => SidebarItemClick(category, event)
    });

    // Global Sidebar Blank Click
    const sidebar = document.getElementById('id-sidebar');
    sidebar.addEventListener('click', (event) => {
        // check if the click was not on an anchor element
        if (event.target.tagName.toLowerCase() !== 'a' && sidebar) {
            SidebarBlankClick(event);
        }
    });
}
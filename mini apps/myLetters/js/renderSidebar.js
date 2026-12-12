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
        { name: "+ add" },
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
        if (category.name.endsWith('add')) {
            clsBasis.userInput("Add Category", "Please enter the new category name:", (input) => {
                if (input) {
                    console.log('New category added:', input);
                }
            });
        }
    } else {
        if (event.target.dataset.parent.endsWith('rename')) {
            clsBasis.confirm("Rename Category", "Are you sure you want to rename this category?", (confirmed) => {
                if (confirmed) {
                    console.log('Category renamed:', category.name);
                }
            });
        }
        if (event.target.dataset.parent.endsWith('delete')) {
            clsBasis.confirm("Delete Category", "Are you sure you want to delete this category?", (confirmed) => {
                if (confirmed) {
                    console.log('Category deleted:', category.name);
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
        sidebearcategories = getSidebarCategories(MEINE_BRIEFE);
    }

    if (PAGE_MODUS == PAGE_MODI.TEXTEDITOR) {
        sidebearcategories = generateKeyOptions(MEINE_BRIEFE);
    }

    // Befüllt die Sidebar und aktiviert automatisch die Dropdown-Klicks
    clsNav.CreateSidebar(sidebar, sidebearcategories, {
        clear: true,
        onItemClick: (category, event) => SidebarItemClick(category, event)
    });
}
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

function renderSidebar() {
    const sidebar = document.querySelector('.sidebar-top');
    if (!sidebar) return;

    const sidebearcategories = getSidebarCategories(MEINE_BRIEFE);

    // Befüllt die Sidebar und aktiviert automatisch die Dropdown-Klicks
    clsNav.CreateSidebar(sidebar, sidebearcategories, {
        clear: true,
        onItemClick: (category, event) => {
            console.log('Ausgewählt:', category.name);
        }
    });
}
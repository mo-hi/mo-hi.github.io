function renderSidebar() {
    const sidebar = document.querySelector('.sidebar-top');
    if (!sidebar) return;

    const sidebearcategories = [
        {
            name: "Year",
            children: [
                { name: "2024" },
                { name: "2025" },
                { name: "2026" }
            ]
        },
        {
            name: "Path",
            children: [
                { name: "Inbox" },
                { name: "Sent" },
                { name: "Drafts" }
            ]
        }
    ];

    // Befüllt die Sidebar und aktiviert automatisch die Dropdown-Klicks
    clsNav.CreateSidebar(sidebar, sidebearcategories, {
        clear: true,
        onItemClick: (category, event) => {
            // Optional: Hier kannst du direkt reagieren, wenn z. B. "2025" oder "Inbox" geklickt wird
            console.log('Ausgewählt:', category.name);
        }
    });
}
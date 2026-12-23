// Handles sidebar item click events
// There's also a sidebar click handler in navAI.js that manages adding classes to indicate active items in the sidebar
// This file handles the logic for what happens when a sidebar item is clicked: Functions here do:
//    - Do not change the layout/UI of the sidebar
//    - Do not change the sidebar classes or content
//    - Only changes the content or page properties


function SidebarItemClick(category, event) {
    if (PAGE_MODUS == PAGE_MODI.DOCUMENTS) {
        console.log('Ausgewählt:', category.name, 'Parent:', event.target.dataset.parent);

        let parent = event.target.dataset.parent;
        let clickedValue = category.name;
        clsCONTENT.setContentFilter('showOnly', parent, clickedValue);
        renderContent();
    }

    if (PAGE_MODUS == PAGE_MODI.TEXTEDITOR) {
        _SidebarItemClick_TextEditor(category, event);
    }
}

function SidebarBlankClick(event) {
    if (PAGE_MODUS == PAGE_MODI.DOCUMENTS) {
        clsCONTENT.clearContentFilter();
        renderContent();
    }
}
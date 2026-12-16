function renderContent() {
    if (PAGE_MODUS === PAGE_MODI.TEXTEDITOR) {
        clsEDITOR.show();
        return;
    }
    if (PAGE_MODUS === PAGE_MODI.DOCUMENTS) {
        clsCONTENT.show();
        return;
    }

}

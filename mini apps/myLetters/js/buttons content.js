
function openProperties(brief, card) {
    ACTIVE_BRIEF = brief;
    clsHelper.CardSetActiveClass(card);
    
    renderProperties(brief);
}


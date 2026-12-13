

class clsHelper {
    constructor() {
        // Initialize helper-related properties here if needed
    }
}

clsHelper.CardSetActiveClass = function(card) {
    if (!card || !card.classList.contains('card')) return;

    const allCards = document.querySelectorAll('.card');
    allCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
}

clsHelper.IsItemDocument = function(item) {
    return item && item.path !== undefined;
}

clsHelper.IsItemLink = function(item) {
    return item && item.url !== undefined;
}
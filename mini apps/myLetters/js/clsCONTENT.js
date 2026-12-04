class clsCONTENT {
    constructor() {
        // Initialize content-related properties here
    }
}

clsCONTENT.setActiveCard = function(card) {
    // check if card is of type div with class 'card'
    if (!card || !card.classList.contains('card')) return;

    const allCards = document.querySelectorAll('.card');
    allCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
};

clsCONTENT.getActiveBrief = function() {
    const activeCard = document.querySelector('.card.active');
    if (!activeCard) return null;
    
    return MEINE_BRIEFE[activeCard.dataset.index] || null;
};

clsCONTENT.briefHasChanged = function(index) {
    if (!Briefe_Changed.includes(index)) {
        Briefe_Changed.push(index);
    }
};

clsCONTENT.isBriefChanged = function(index) {
    return Briefe_Changed.includes(index);
};

clsCONTENT.clearChangedBriefe = function() {
    Briefe_Changed = [];
    //  remove the 'changed' class from all cards
    const allCards = document.querySelectorAll('.card');
    allCards.forEach(c => c.classList.remove('changed'));
};
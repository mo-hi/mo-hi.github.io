const PAGE_MODI = Object.freeze({
    DOCUMENTS: 'documents',
    TEXTEDITOR: 'texteditor'
});

var PAGE_MODUS = PAGE_MODI.DOCUMENTS

var MEINE_BRIEFE = [];

// list indexes of Briefe that have been changed, e. g. [0, 2, 5]
var Briefe_Changed = []


var ACTIVE_BRIEF = null

var TEXTEDITOR_OPEN = false;
var REMEMBERED_CONTENT = null


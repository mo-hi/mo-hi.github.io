const PAGE_MODI = Object.freeze({
    DOCUMENTS: 'documents',
    TEXTEDITOR: 'texteditor'
});

var PAGE_MODUS = PAGE_MODI.DOCUMENTS

var MEINE_ITEMS = [];

// list indexes of items that have been changed, e. g. [0, 2, 5]
var Items_Changed = []


var ACTIVE_BRIEF = null

var REMEMBERED_CONTENT = null

class clsBasis {
    // You can leave this completely empty 
    // or put global variables/core settings here
}

var DEFAULT_ITEM_DOCUMENT = {
            name: 'neues Item',
            path: 'somepath.pdf',
            
            description: '',
            tags: ''
        };

var DEFAULT_ITEM_LINK = {
            name: 'google',
            url: 'https://www.google.com',

            description: 'the search engine',
            tags: ''
        };


MEINE_ITEMS.push(DEFAULT_ITEM_DOCUMENT);

renderSidebar()
renderContent()
renderProperties()

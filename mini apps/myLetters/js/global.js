const PAGE_MODI = Object.freeze({
    DOCUMENTS: 'documents',
    TEXTEDITOR: 'texteditor'
});

var PAGE_MODUS = PAGE_MODI.DOCUMENTS

var MEINE_ITEMS = [];

// list indexes of items that have been changed, e. g. [0, 2, 5]
var Items_Changed = []


// Current Filter applied to Content
var CONTENT_FILTER = {
    ignore:[
        {key: "", values: []}
    ],
    showOnly: [
        {key: "", values: []}
    ]
}

var ACTIVE_ITEM = null

var REMEMBERED_CONTENT = null

class clsBasis {
    // You can leave this completely empty 
    // or put global variables/core settings here
}

const DEFAULT_ITEM_DOCUMENT = {
            name: 'neues Item',
            path: 'somepath.pdf',
            
            description: '',
            tags: '',
            thumb: ''
        };

const DEFAULT_ITEM_LINK = {
            name: 'google',
            url: 'https://www.google.com',

            description: 'the search engine',
            tags: ''
        };


MEINE_ITEMS.push(DEFAULT_ITEM_DOCUMENT);


var MEINE_PREDEFINED_KEYS = Array.from([
    ...new Set([
        ...Object.keys(DEFAULT_ITEM_DOCUMENT),
        ...Object.keys(DEFAULT_ITEM_LINK)
    ])
]);

const SIDEBAR_DONT_SHOW_KEYS = ['name','thumb'];
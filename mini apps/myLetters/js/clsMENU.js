class clsMENU {
    constructor() {
        // Initialize menubar properties if needed
    }
}

clsMENU.showMessage = function(message) {
    const messageElement = document.getElementById("id-menubar-message");
    if (messageElement) {
        messageElement.textContent = message;
    }
}

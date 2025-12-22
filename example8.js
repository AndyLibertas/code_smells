// Smell: Long function doing many things
function handleOrder() {
    validateInput();
    checkInventory();
    calculateTotal();
    processPayment();
    sendEmail();
    updateAnalytics();
}

// Clean: Decomponse into focused functions
function handleOrder() {
    validateOrder();
    calculateTotal();
    processPayment();
    notifyUser();
}

function validateOrder() {
    validateInput();
    checkInventory();
}

function notifyUser() {
    sendEmail();
    updateAnalytics();
}
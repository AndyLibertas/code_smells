// Smell: Silent catch block
try {
    riskyOperation();
} catch (e) {
    // ignored
}

// Clean: Log or handle the error
try {
    riskyOperation()
} catch (e) {
    console.error('Operation failed:', e.message);
    showUserFriendlyMessage();
}
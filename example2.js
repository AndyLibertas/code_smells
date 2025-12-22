// Smell: Hard to read
if(isLoggedIn){showDashboard();updatedUserActivity();logAnalytics();}

// Clean: Structured and readable
if (isLoggedIn) {
    showDashboard();
    updateUserActivity();
    logAnalytics();
}
// Smell: Missing default case
switch (role) {
    case 'admin': doAdmin(); break;
    case 'user': doUser(); break;
}

// Clean: Always handle fallback
switch (role) {
    case 'admin': return doAdmin();
    case 'user': return doUser();
    default: return handleUnknown();
}


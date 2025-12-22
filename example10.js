// Smell: Deeply nested conditionals
if (user) {
    if (user.isActive) {
        if (user.role === 'admin') {
            accessAdminPanel();
        }
    }
}

// Clean: Guard clause / early return
if (!user || !user.isActive || user.role !== 'admin') return;
accessAdminPanel();
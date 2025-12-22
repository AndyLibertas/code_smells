// Smell: Complex loop logic
for (let i = 0; i < users.length; i++) {
    if (users[i].isActive && users[i].age > 18) {
        active.push(users[i].name);
    }
}

// Clean: Expressive functional style
const active = users    
    .filter(u => u.isActive && u.age > 18)
    .map(u => u.name);

    
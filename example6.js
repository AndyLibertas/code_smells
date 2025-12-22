// Smell: Too many parameters
function createUser(name, age, email, address, isAdmin);

// Clean: use an object paremter
function createUser({ name, age, email, address, isAdmin }) {}
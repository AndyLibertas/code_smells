// Smell: Mixed styles
function greet(name) {
    return "Hello, " + name
}

const bye = (name) => {
    return 'Goodbye, ' + name;
}

// Clean: Consistent modern syntax
const greet = (name) => {
    return `Hello, ${name}`;
}

const bye = (name) => {
    return `Goodbye, ${name}`
}
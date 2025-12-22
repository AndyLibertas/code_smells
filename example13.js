// Smell: Function mutates external variable
let total = 0;
function addToTotal(amount) { total += amount; }

// Clean: Pure function
function addToTotal(total, amount) {
    return total + amount;
}
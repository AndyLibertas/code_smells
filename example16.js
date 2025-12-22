// Smell: Multiple loops over same array
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(n => n % 2 === 0);
const doubled = [];
evens.forEach(e => doubled.push(e * 2));

// Clean: Combine using reduce
const doubledEvens = numbers.reduce((acc, n) => {
    if (n % 2 === 0) acc.push(n * 2);
    return acc;
}, []);
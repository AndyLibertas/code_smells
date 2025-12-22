// Smell: Primitives for structured data
const order = ["Tapas", "123 Main St", 2, 299];

// Clean: Use object with named fields
const order = {
    customerName: "Tapas",
    address: "123 Main St",
    quantity: 2,
    totalPrice: 299
}
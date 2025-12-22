// Smell: Magic values
if (user.role === "01") discount = 0.1

// Clean: Named constants
const ADMIN_ROLE = "01";
const ADMIN_DISCOUNT = 0.1;

if (user.role === ADMIN_ROLE) discount = ADMIN_DISCOUNT;

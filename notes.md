# Let's Learn
## Why clean code matters
## Learning Objectives
## SLDC & the Coding Phase
## What is Code Smell?
## Why is Code Smell Bad?
## What is Clean Code?
## How to Detect Code Smell?
## Common Code Smells in JavaScript
## From Smell to Shine: Live Refactoring Examples
## Best Practices to Follow
## Further Resources
## Tasks and Assignments

# Why Clean Code Matters
## Clean code is like a clean kitchen, if it's clean, coding is fun.

# You'll be able to
## Identify common JavaScript code smells in real code
## Explain why each smell is harmful
## Apply practice refactorings to turn smelly code into clean code
## Use simple tools and techniques
## Complete three hands-on refactoring exercises by the end

# SDLC
## 1. Planning
## 2. Requirement Analysis
## 3. Design and Architecture
## 4. Coding
## 5. Testing and QA
## 6. Deployment
## 7. Maintenance

# Code Smell
## Code Smell is any surface-level indication in code that suggests a deaper problem in design or maintainability.
## Ex: Code with bad indentation and lack of spacing
## Ex: Long function doing many things
## Ex: ignoring potential errors

# Code Smell is Bad, because ...
## Smell spreads. One bad function inspires another.
## It slows down development, increases bugs, and scares new team members
## The longer it stays, the more expensive it becomes, and creates "Tech Debts". Tech debt is when you create a feature, deliver the feature, and now there are a lot of bugs, and you have to fix these "debts".
```javascript
function calculate(p, t, r) {
    return (p*t*r)/100;
}
```
This code is unclear because the parameters p, t and r aren't clear and aren't obvious to someone without domain knowledge. 

# Clean Code
## Expressive
## Predictable
## Intention Revealing
```javascript
function calculateSimpleInterest(principal, time, rate) {
    return (principal * time * rate) / 100;
}
```
This function is clean code because there's clear naming, we know what it's supposed to do, and we know it's intention. 

# Detect Smell
## Review - do a self-review of your own code
## Symptoms and Signs
## Tools
### Ex: Prettier, ESLint

# Common Code Smells
## 1. Formatting & Readability
## 2. Naming & Structure
## 3. Code Complexity
## 4. Logic & Maintainability
## 5. Design & Architecture
## 6. Error Handling & Resilience
## 7. Performance & Efficiency

# Formatting & Readability
## Purpose: Visual clarity and consistency
```javascript
// Smell: bad indentation and lack of spacing
const sum=(a, b)=>{
const result=a+b;
return result;
}
```

```javascript
// Smell: hard to read
if(isLoggedIn)
{showDashboard();updateUserActivity();logAnalytics();}
```

```javascript
// Smell: Over-commented code
// Create user object
// Assign name and email
// Save to database
function saveUser(name, email) {
    const user = { name, email };
    db.save(user);
}
```

```javascript
function greet(name) {
    return "Hello, " + name
}

const bye = (name) => {
    return 'Goodbye, ' + name;
};
```

```javascript
// Smell: Inconsistent naming
let user_name = "Tapas";
let UserAge = 32;
let isloggedIn = true;
```

# Nmaing & Structure
## Purpose: Meaninful naming and organization
```javascript
// Smell: Random naming
headerFile.js
userUtils.JS
dbhelper.js
```

```javascript
// Smell: unclear variable names
let x = 10; let y = 20
```

```javascript
// Smell: Function doing multiple things
function updateUser(user) {
    user.name = 'Tapas';
    sendEmail(user);
    logChange(user);
}
```

```javascript
// Smell: Too many parameters
function createUser(name, age, email, address, isAdmin) {}
```

# Code Complexity
## Purpose reduce the cognitive load and unecessary complications
```javascript
// Smell: Long function doing many things
function handleOrder() {
    validateInput();
    checkInventory();
    calculateTotal();
    processPayment();
    sendEmail();
    updateAnalytics();
}
```
```javascript
// Smell: God class with many responsibilities
class UserManager {
    createUser() {}
    deleteUser() {}
    sendEmail() {}
    logUserActivity() {}
}
```
```javascript
// Smell: Complex loop logic
for (let i = 0; i < users.length; i++) {
    if (users[i].isActive && users[i].age > 18) {
        active.push(users[i].name);
    }
}
```
```javascript
// Smell: magic values
if (user.role === "01") discount = 0.1; 
```

# Logic & Maintainability
## Purpose: How easy is it to understand and change behavior
```javascript 
// Smell: Duplicate logic
function addUser() { saveToDB(); logAction(); }
function removeUser() { saveToDB(); logAction(); }
```
```javascript
// Smell: Unecessary temporary variable
const total = price * quantity;
return total;
```
```javascript
// Smell: Deeply nested conditionals
if (user) {
    if (user.isActive) {
        if (user.role === 'admin') {
            accessAdminPanel();
        }
    }
}
```
```javascript
// Smell: Missing default case
switch (role) {
    case 'admin': doAdmin(); break;
    case 'user': doUser(); break;
}
```
```javascript
// Smell: Loose equality
if (count == '5') {}
```

# Design & Architecture
## Purpose: Higher-level design issues
```javascript
// Smell: Directly mixing responsibilities
function sendEmail(user) {
    console.log("Email sent to", user.email);
    updateUserStatus(user.id, "emailed");
    addLog("Email", user.id)
}
```
```javascript
// Smell: Global mutable state
let userCount = 0;
function addUser() { userCount++; }
```
```javascript
// Smell: Function mutates external variable
let total = 0;
function addToTotal(amount) { total += amount; }
```

# Error Handling & Resilience
## Purpose: Often overlooked; affects reliability
```javascript
// Smell: Ignoring potential errors
const data = JSON.parse(jsonString);
```
```javascript
// Smell: Silient catch block
try {
    riskyOperation();
} catch (e) {
    // ignored
}
```
```javascript
// Smell: Assming request always succeeds
const data = await
fetch('/api/user').then(res => res.json());
```

# Performance & Efficiency
## Purpose Important for scalable or UI-heacy apps
```javascript
// Smell: Multiple loops over the same array
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(n => n % 2 === 0);
const doubled = [];
evens.forEach(e => doubled.push(e * 2));
```
```javascript
// Smell: Inline function recreated on every render
function List({ items }) {
    return items.map((item => (
        <Item key={item.id} onClick={() => alert(item.name)} />
    )))
}
```

# Tools
## ESLint
## Prettier

# Best Practices to Follow
## Follow consistent naming conventions
## Write small, focused functions
## Eliminate magic numbers
## Prefer clarity over clever tricks
## Write tests - they force a cleaner design
## Refactor regularly, not occasionally.

# Further resources
## Clean Code: A Handbook of Agile Software Crafmanship by Robert C. Martin and other mentors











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
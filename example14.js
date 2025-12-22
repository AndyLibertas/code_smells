// Smell: Ignoring potential errors
const data = JSON.parse(jsonString);

// Clean: Handle errors gracefully
let data;
try {
    data = JSON.parse(jsonString);
} catch (error) {
    console.error("Invalid JSON:", error);
    data = null; // or fallback
}
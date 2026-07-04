// Environment variables live in process.env.
// Run with: GREETING=Hola node examples/03-env.js
const greeting = process.env.GREETING || 'Hello';
console.log(`${greeting}, world!`);

// Common real-world use: configuration like ports and API keys.
const port = process.env.PORT || 3000;
console.log(`A server would listen on port ${port}`);

// CommonJS module: whatever you assign to module.exports is what require() returns.
const PI = 3.14159;

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

// This helper is NOT exported, so it's private to this file.
function secretHelper() {
  return 'you cannot require me';
}

module.exports = { add, multiply, PI };

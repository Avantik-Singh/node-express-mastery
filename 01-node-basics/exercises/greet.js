// EXERCISE: complete the two functions below.
// Check your work with: npm test -- 01-node-basics

// TODO 1: return the string "Hello, <name>!" for a given name.
// e.g. greet('Ada') -> "Hello, Ada!"
function greet(name) {
  // your code here
}

// TODO 2: given an argv array like the real process.argv
// (['/path/to/node', '/path/to/script.js', 'Ada', 'Linus']),
// return an array of greetings for the real arguments only:
// ['Hello, Ada!', 'Hello, Linus!']
// Hint: use .slice(2) and the greet function above.
function greetFromArgv(argv) {
  // your code here
}

module.exports = { greet, greetFromArgv };

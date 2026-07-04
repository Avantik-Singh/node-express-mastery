// Command-line arguments live in process.argv.
// Run with: node examples/02-argv.js Alice Bob
console.log('Full argv:', process.argv);

// The first two entries are the node binary and this script's path,
// so the "real" arguments start at index 2:
const args = process.argv.slice(2);
console.log('Your arguments:', args);

for (const name of args) {
  console.log(`Hello, ${name}!`);
}

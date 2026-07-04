// CommonJS: require() loads another module synchronously.
const { add, multiply, PI } = require('./02-cjs-math');

console.log('2 + 3 =', add(2, 3));
console.log('4 * 5 =', multiply(4, 5));
console.log('PI =', PI);

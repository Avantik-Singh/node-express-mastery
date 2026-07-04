// Predict the output order BEFORE running this!

console.log('1: synchronous start');

setTimeout(() => console.log('4: setTimeout 0ms (macrotask)'), 0);

Promise.resolve().then(() => console.log('3: promise .then (microtask)'));

console.log('2: synchronous end');

// Order: 1, 2, 3, 4
// - Synchronous code always finishes first.
// - Microtasks (promise callbacks) run before macrotasks (timers),
//   even a 0ms timer.

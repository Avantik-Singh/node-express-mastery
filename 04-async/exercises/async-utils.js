// EXERCISE: async utilities.
// Check your work with: npm test -- 04-async

// TODO 1: return a Promise that resolves with `value` after `ms` milliseconds.
// Hint: new Promise + setTimeout
function delay(ms, value) {
  // your code here
}

// TODO 2: fetchAll takes an array of ids and a fetcher function
// (fetcher(id) returns a Promise). Fetch ALL ids IN PARALLEL and return
// a Promise of the array of results, in the same order as ids.
// Hint: .map + Promise.all
async function fetchAll(ids, fetcher) {
  // your code here
}

// TODO 3: retry calls fn() (which returns a Promise). If it rejects,
// try again — up to `attempts` total tries. If all attempts fail,
// throw the last error.
async function retry(fn, attempts) {
  // your code here
}

module.exports = { delay, fetchAll, retry };

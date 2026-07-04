// A Promise represents a value that will exist later.
// States: pending -> fulfilled (resolve) or rejected (reject).

function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) return reject(new Error('Invalid id'));
      resolve({ id, name: `User ${id}` });
    }, 300);
  });
}

// Chaining flattens the nesting problem:
fetchUser(1)
  .then((user) => {
    console.log('Got:', user);
    return fetchUser(2); // return a promise to chain
  })
  .then((user2) => console.log('Got:', user2))
  .catch((err) => console.error('Failed:', err.message))
  .finally(() => console.log('Done (success or failure).'));

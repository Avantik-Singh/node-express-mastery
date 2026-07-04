// The callback pattern: "call this function when you're done".
// Node convention: callback(error, result) — error first!

function fetchUser(id, callback) {
  setTimeout(() => {
    if (id <= 0) return callback(new Error('Invalid id'));
    callback(null, { id, name: `User ${id}` });
  }, 300);
}

fetchUser(1, (err, user) => {
  if (err) return console.error('Failed:', err.message);
  console.log('Got:', user);

  // Nesting callbacks quickly becomes "callback hell":
  fetchUser(2, (err, user2) => {
    if (err) return console.error('Failed:', err.message);
    console.log('Got:', user2);
    // imagine 3 more levels of this...
  });
});

console.log('This prints FIRST — fetchUser is async!');

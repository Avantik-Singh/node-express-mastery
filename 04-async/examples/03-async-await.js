// async/await: the modern way. Same promises, readable syntax.

function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) return reject(new Error('Invalid id'));
      resolve({ id, name: `User ${id}` });
    }, 300);
  });
}

async function main() {
  try {
    const user1 = await fetchUser(1); // pauses HERE, not the whole program
    console.log('Got:', user1);

    const user2 = await fetchUser(2);
    console.log('Got:', user2);

    await fetchUser(-1); // this will throw
  } catch (err) {
    console.error('Caught:', err.message); // errors become normal try/catch
  }
}

main();
console.log('Still prints first — async functions return immediately.');

// Sequential vs parallel awaits — a classic performance mistake.

const delay = (ms, value) => new Promise((r) => setTimeout(() => r(value), ms));

async function sequential() {
  const start = Date.now();
  const a = await delay(300, 'a'); // waits 300ms
  const b = await delay(300, 'b'); // then waits ANOTHER 300ms
  console.log(`sequential: [${a}, ${b}] in ${Date.now() - start}ms (~600ms)`);
}

async function parallel() {
  const start = Date.now();
  // Start both immediately, then wait for both together:
  const [a, b] = await Promise.all([delay(300, 'a'), delay(300, 'b')]);
  console.log(`parallel:   [${a}, ${b}] in ${Date.now() - start}ms (~300ms)`);
}

(async () => {
  await sequential();
  await parallel();
})();

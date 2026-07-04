# 04 — Async JavaScript

Node is **single-threaded** but **non-blocking**: slow operations (file I/O, network) run in the background while your code keeps going. Understanding async is *the* most important Node skill.

## The evolution

1. **Callbacks** — pass a function to be called later. Leads to "callback hell".
2. **Promises** — an object representing a future value. Chain with `.then()` / `.catch()`.
3. **async/await** — syntax sugar over Promises. Reads like synchronous code. **Use this.**

```js
// callback           // promise                    // async/await
readFile(f, (e, d) => readFile(f).then(d => ...)    const d = await readFile(f);
  ...);                 .catch(e => ...);           // wrap in try/catch
```

## The event loop (mental model)

1. Run your synchronous code top to bottom.
2. Async operations (timers, I/O) are handed off; their callbacks are queued when done.
3. When the call stack is empty, the event loop runs queued callbacks.

That's why `setTimeout(fn, 0)` runs *after* all synchronous code.

## Useful Promise tools

- `Promise.all([p1, p2])` — run in parallel, wait for all (fails fast).
- `Promise.allSettled([...])` — wait for all, never throws.
- `Promise.race([...])` — first to settle wins.

## Run the examples

```bash
node examples/01-callbacks.js
node examples/02-promises.js
node examples/03-async-await.js
node examples/04-event-loop.js
node examples/05-parallel.js
```

## Exercises

Complete `exercises/async-utils.js`, then:

```bash
npm test -- 04-async
```

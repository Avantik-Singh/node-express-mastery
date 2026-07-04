# 05 — Events

Node is built around the **event-driven** pattern: objects emit named events, and listeners react. HTTP servers, streams, and process signals all use `EventEmitter` under the hood.

## The API

```js
const { EventEmitter } = require('node:events');
const emitter = new EventEmitter();

emitter.on('greet', (name) => console.log(`Hi ${name}`)); // subscribe
emitter.once('greet', ...);                               // fire only once
emitter.emit('greet', 'Ada');                             // publish (synchronous!)
emitter.off('greet', listener);                           // unsubscribe
```

Key facts:
- `emit()` calls listeners **synchronously**, in registration order.
- `emit()` returns `true` if there was at least one listener.
- An `'error'` event with **no listener** crashes the process — always handle it.

## Run the examples

```bash
node examples/01-basic-events.js
node examples/02-custom-emitter.js
```

## Exercises

Complete `exercises/logger.js`, then:

```bash
npm test -- 05-events
```

const { EventEmitter } = require('node:events');

const emitter = new EventEmitter();

// on: run every time the event fires
emitter.on('order', (item, qty) => {
  console.log(`New order: ${qty}x ${item}`);
});

// once: run only the first time
emitter.once('order', () => {
  console.log('(first order celebration! 🎉 — this prints once)');
});

emitter.emit('order', 'coffee', 2);
emitter.emit('order', 'bagel', 1); // 'once' listener is gone now

// emit returns whether anyone was listening
console.log('Anyone listening to "refund"?', emitter.emit('refund'));

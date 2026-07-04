// EXERCISE: build an event-driven Logger.
// Check your work with: npm test -- 05-events
const { EventEmitter } = require('node:events');

// TODO: implement a Logger class that extends EventEmitter with:
//
// log(message)
//   - pushes { level: 'info', message } onto this.entries
//   - emits a 'log' event with that same entry object
//
// error(message)
//   - pushes { level: 'error', message } onto this.entries
//   - emits a 'log' event with the entry AND an 'error-logged' event
//     with just the message string
//
// The constructor should initialize this.entries = []
// (remember to call super() first!)

class Logger extends EventEmitter {
  // your code here
}

module.exports = { Logger };

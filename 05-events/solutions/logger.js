const { EventEmitter } = require('node:events');

class Logger extends EventEmitter {
  constructor() {
    super();
    this.entries = [];
  }

  log(message) {
    const entry = { level: 'info', message };
    this.entries.push(entry);
    this.emit('log', entry);
  }

  error(message) {
    const entry = { level: 'error', message };
    this.entries.push(entry);
    this.emit('log', entry);
    this.emit('error-logged', message);
  }
}

module.exports = { Logger };

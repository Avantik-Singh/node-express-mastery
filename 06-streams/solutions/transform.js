const { Transform } = require('node:stream');

function createUpperCaseStream() {
  return new Transform({
    transform(chunk, encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });
}

module.exports = { createUpperCaseStream };

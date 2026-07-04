// EXERCISE: build a custom Transform stream.
// Check your work with: npm test -- 06-streams
const { Transform } = require('node:stream');

// TODO: implement createUpperCaseStream() — returns a Transform stream
// that converts every chunk of text to UPPERCASE.
//
// Pattern:
//   new Transform({
//     transform(chunk, encoding, callback) {
//       // chunk is a Buffer; use chunk.toString() to get the text.
//       // Call callback(null, transformedText) when done.
//     }
//   })
function createUpperCaseStream() {
  // your code here
}

module.exports = { createUpperCaseStream };

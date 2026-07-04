// EXERCISE: file utilities using fs/promises and path.
// Check your work with: npm test -- 03-core-modules
const fs = require('node:fs/promises');
const path = require('node:path');

// TODO 1: read the file at filePath (utf8) and return the number of lines.
// A line is separated by '\n'. An empty file has 0 lines.
// e.g. "a\nb\nc" -> 3, "a\nb\n" -> 2 (trailing newline doesn't add a line)
async function countLines(filePath) {
  // your code here
}

// TODO 2: return the extension of fileName WITHOUT the dot, lowercased.
// e.g. 'Photo.PNG' -> 'png', 'notes.txt' -> 'txt', 'README' -> ''
// Hint: path.extname
function getExtension(fileName) {
  // your code here
}

// TODO 3: write the given lines (array of strings) to filePath,
// joined by '\n' with a trailing newline at the end.
async function writeLines(filePath, lines) {
  // your code here
}

module.exports = { countLines, getExtension, writeLines };

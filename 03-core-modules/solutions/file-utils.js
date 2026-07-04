const fs = require('node:fs/promises');
const path = require('node:path');

async function countLines(filePath) {
  const content = await fs.readFile(filePath, 'utf8');
  if (content === '') return 0;
  return content.replace(/\n$/, '').split('\n').length;
}

function getExtension(fileName) {
  return path.extname(fileName).slice(1).toLowerCase();
}

async function writeLines(filePath, lines) {
  await fs.writeFile(filePath, lines.join('\n') + '\n');
}

module.exports = { countLines, getExtension, writeLines };

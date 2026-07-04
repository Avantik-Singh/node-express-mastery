// Promise-based fs: the modern way. Non-blocking + clean async/await syntax.
const fs = require('node:fs/promises');
const path = require('node:path');

async function main() {
  const file = path.join(__dirname, 'demo-async.txt');

  await fs.writeFile(file, 'Hello async world\n');
  const content = await fs.readFile(file, 'utf8');
  console.log('Read back:', content.trim());

  // list this directory
  const entries = await fs.readdir(__dirname);
  console.log('Files here:', entries);

  await fs.unlink(file);
  console.log('Cleaned up.');
}

main().catch(console.error);

// Synchronous fs: simple, but blocks the whole program while it works.
// Fine for small scripts; avoid in servers.
const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, 'demo.txt');

fs.writeFileSync(file, 'First line\n');
fs.appendFileSync(file, 'Second line\n');

const content = fs.readFileSync(file, 'utf8'); // without 'utf8' you get a Buffer
console.log('File contents:\n' + content);

console.log('Exists?', fs.existsSync(file));
fs.unlinkSync(file); // delete
console.log('Exists after delete?', fs.existsSync(file));

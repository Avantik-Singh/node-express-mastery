const path = require('node:path');

// join builds a path with the right separators for your OS
console.log('join:', path.join('users', 'alice', 'notes.txt'));

// useful parsers
const file = '/home/alice/photos/holiday.png';
console.log('basename:', path.basename(file)); // holiday.png
console.log('extname:', path.extname(file)); // .png
console.log('dirname:', path.dirname(file)); // /home/alice/photos

// __dirname is the absolute directory of THIS file
console.log('this file lives in:', __dirname);
console.log('sibling file path:', path.join(__dirname, '02-fs-sync.js'));

// Buffers hold raw bytes.
const buf = Buffer.from('Hello, Node!');

console.log('Buffer:', buf); // <Buffer 48 65 6c 6c 6f ...>
console.log('Length (bytes):', buf.length);
console.log('As string:', buf.toString('utf8'));
console.log('As base64:', buf.toString('base64'));
console.log('As hex:', buf.toString('hex'));

// Multi-byte characters take more than one byte:
const emoji = Buffer.from('🚀');
console.log('"🚀" is', emoji.length, 'bytes'); // 4

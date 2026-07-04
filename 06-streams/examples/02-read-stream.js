// Reading a file chunk-by-chunk with a Readable stream.
const fs = require('node:fs');
const path = require('node:path');

// First create a sample file to read
const file = path.join(__dirname, 'sample.txt');
fs.writeFileSync(file, 'line\n'.repeat(10000)); // ~50KB

const stream = fs.createReadStream(file, { highWaterMark: 16 * 1024 }); // 16KB chunks

let chunks = 0;
let bytes = 0;

stream.on('data', (chunk) => {
  chunks++;
  bytes += chunk.length;
  console.log(`chunk ${chunks}: ${chunk.length} bytes`);
});

stream.on('end', () => {
  console.log(`Done: ${bytes} bytes in ${chunks} chunks (never all in memory at once)`);
  fs.unlinkSync(file);
});

stream.on('error', (err) => console.error('Stream error:', err.message));

// pipeline(): connect streams with proper error handling.
// Here: read a file -> gzip it -> write the compressed file.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { pipeline } = require('node:stream/promises');

async function main() {
  const input = path.join(__dirname, 'big.txt');
  const output = path.join(__dirname, 'big.txt.gz');

  fs.writeFileSync(input, 'The same line of text, repeated.\n'.repeat(5000));

  await pipeline(
    fs.createReadStream(input),
    zlib.createGzip(), // a Transform stream
    fs.createWriteStream(output)
  );

  const before = fs.statSync(input).size;
  const after = fs.statSync(output).size;
  console.log(`Compressed ${before} bytes -> ${after} bytes`);

  fs.unlinkSync(input);
  fs.unlinkSync(output);
}

main().catch(console.error);

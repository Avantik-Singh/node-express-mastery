# 06 — Streams & Buffers

## Buffers

A `Buffer` is raw binary data. `fs.readFile` without an encoding returns one.

```js
const buf = Buffer.from('hello');
buf.length;          // 5 (bytes)
buf.toString('utf8'); // 'hello'
```

## Streams

Streams process data **piece by piece** instead of loading it all into memory. Reading a 10GB file with `readFile` = 10GB of RAM. With a stream = a few KB at a time.

Four types:
- **Readable** — data source (`fs.createReadStream`, an HTTP request)
- **Writable** — data sink (`fs.createWriteStream`, an HTTP response)
- **Duplex** — both (TCP socket)
- **Transform** — modifies data flowing through (gzip, encryption)

## Piping

```js
readable.pipe(transform).pipe(writable);
```

Prefer `pipeline()` from `node:stream/promises` — it handles errors and cleanup:

```js
const { pipeline } = require('node:stream/promises');
await pipeline(source, transform, destination);
```

## Run the examples

```bash
node examples/01-buffers.js
node examples/02-read-stream.js
node examples/03-pipeline.js
```

## Exercises

Complete `exercises/transform.js`, then:

```bash
npm test -- 06-streams
```

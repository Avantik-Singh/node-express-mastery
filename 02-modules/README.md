# 02 — Modules

Modules let you split code across files. Node supports two systems:

## CommonJS (CJS) — the classic Node way

```js
// math.js
module.exports = { add };
// app.js
const { add } = require('./math');
```

## ES Modules (ESM) — the modern standard

```js
// math.mjs
export function add(a, b) { ... }
// app.mjs
import { add } from './math.mjs';
```

## Which is which?

| | CommonJS | ES Modules |
|---|---|---|
| File extension | `.js` (default) or `.cjs` | `.mjs`, or `.js` with `"type": "module"` in package.json |
| Import | `require()` | `import` |
| Export | `module.exports` / `exports` | `export` / `export default` |
| Loading | synchronous | asynchronous (supports top-level `await`) |

This repo uses **CommonJS** (the Node default) so everything works without extra config, but you should be able to read both.

## Run the examples

```bash
node examples/01-cjs-app.js
node examples/03-esm-app.mjs
```

## Exercises

Complete `exercises/calculator.js`, then:

```bash
npm test -- 02-modules
```

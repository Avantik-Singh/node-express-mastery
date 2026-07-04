# 01 — Node Basics

Node.js is a JavaScript runtime built on Chrome's V8 engine. It lets you run JS **outside the browser** — on servers, in scripts, on the command line.

## Key concepts

- **Running a script**: `node file.js`
- **`process`**: a global object describing the current Node process
  - `process.argv` — command-line arguments (array; first two are the node binary and script path)
  - `process.env` — environment variables
  - `process.exit(code)` — quit with an exit code (0 = success)
- **Globals**: `console`, `setTimeout`, `__dirname`/`__filename` (in CommonJS), but **no** `window` or `document` — those are browser-only.

## Run the examples

```bash
node examples/01-hello.js
node examples/02-argv.js Alice Bob
GREETING=Hola node examples/03-env.js
node examples/04-process-info.js
```

## Exercises

Open `exercises/greet.js` and complete the TODOs, then check:

```bash
npm test -- 01-node-basics
```

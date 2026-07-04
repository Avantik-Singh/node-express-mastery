# 03 — Core Modules: fs, path, os

Node ships with built-in modules — no install needed. Import them with the `node:` prefix:

```js
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
```

## `path` — build file paths safely

- `path.join('a', 'b', 'c.txt')` → `a/b/c.txt` (handles separators for you)
- `path.extname('photo.png')` → `.png`
- `path.basename('/tmp/photo.png')` → `photo.png`
- `__dirname` → absolute directory of the current file

**Never** concatenate paths with `+` — use `path.join`.

## `fs` — the file system

Every fs function comes in three flavors:

| Flavor | Example | Use when |
|---|---|---|
| Sync | `fs.readFileSync` | small scripts, startup config |
| Callback | `fs.readFile(p, cb)` | legacy code |
| **Promises** | `fs.promises.readFile` | **modern code — prefer this** |

## `os` — system info

`os.platform()`, `os.cpus()`, `os.totalmem()`, `os.homedir()`

## Run the examples

```bash
node examples/01-path.js
node examples/02-fs-sync.js
node examples/03-fs-promises.js
node examples/04-os.js
```

## Exercises

Complete `exercises/file-utils.js`, then:

```bash
npm test -- 03-core-modules
```

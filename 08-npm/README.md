# 08 — npm & Packages

npm is Node's package manager and registry (2M+ packages).

## package.json — the heart of a project

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "scripts": { "start": "node index.js", "test": "node --test" },
  "dependencies": { "express": "^4.21.0" },
  "devDependencies": { "nodemon": "^3.0.0" }
}
```

## Essential commands

| Command | What it does |
|---|---|
| `npm init -y` | create a package.json |
| `npm install express` | add a dependency |
| `npm install -D nodemon` | add a dev-only dependency |
| `npm install` | install everything in package.json |
| `npm run <script>` | run a script from `"scripts"` |
| `npm outdated` / `npm audit` | check for stale/vulnerable deps |

## Semver: `MAJOR.MINOR.PATCH`

- **MAJOR** — breaking changes
- **MINOR** — new features, backwards compatible
- **PATCH** — bug fixes

Range prefixes in package.json:
- `^4.21.0` — any `4.x.x` >= 4.21.0 (most common)
- `~4.21.0` — any `4.21.x`
- `4.21.0` — exactly this version

## Other things to know

- `node_modules/` — installed packages. Never commit it (it's in `.gitignore`).
- `package-lock.json` — exact versions actually installed. **Do** commit it.
- `npx <tool>` — run a package binary without installing it globally.

## Exercises

Complete `exercises/semver.js`, then:

```bash
npm test -- 08-npm
```

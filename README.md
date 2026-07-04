# Node, Express & MERN Mastery

A hands-on tutorial repo that takes you from Node.js fundamentals through Express REST APIs, and on to full MERN stack development (MongoDB, Express, React, Node) — through progressive code examples and exercises you complete yourself.

## How to use this repo

1. Work through the modules **in order** — each builds on the previous one.
2. In each module:
   - Read the module `README.md` (concepts + how to run the examples).
   - Run and tinker with everything in `examples/`.
   - Complete the `exercises/` — each file has `TODO` comments.
   - Check your work by running the module's tests: `npm test -- <module-folder>`.
   - Stuck? Peek at `solutions/` (but try first!).

## Prerequisites

- Node.js >= 18 (check with `node --version`)
- Run `npm install` once at the repo root (only the Express modules need dependencies).

## Curriculum

### Parts 1 & 2 — Node.js and Express

| # | Module | What you'll learn |
|---|--------|-------------------|
| 01 | [Node Basics](01-node-basics/) | Running scripts, `process`, argv, env vars, globals |
| 02 | [Modules](02-modules/) | CommonJS vs ES Modules, exports, `require` vs `import` |
| 03 | [Core Modules](03-core-modules/) | `fs`, `path`, `os` — working with files and the system |
| 04 | [Async JavaScript](04-async/) | Callbacks → Promises → async/await, the event loop |
| 05 | [Events](05-events/) | `EventEmitter` — the pattern behind all of Node |
| 06 | [Streams & Buffers](06-streams/) | Processing data piece-by-piece, piping |
| 07 | [HTTP Server](07-http-server/) | Building a web server with zero dependencies |
| 08 | [npm & Packages](08-npm/) | package.json, dependencies, scripts, semver |
| 09 | [Express Basics](09-express-basics/) | Routing, middleware, request/response |
| 10 | [Express REST API](10-express-rest-api/) | CRUD, routers, validation, error handling |
| 11 | [Capstone Project](11-capstone/) | Build a complete Task Manager API yourself |

### Part 3 — The MERN stack

| # | Module | What you'll learn |
|---|--------|-------------------|
| 12 | [MongoDB & Mongoose](12-mongodb/) | Documents, schemas, models, CRUD queries |
| 13 | [React Fundamentals](13-react/) | Components, props, state, effects, fetching from your API |
| 14 | [MERN Capstone](14-mern-capstone/) | Full-stack Task Manager: React + Express + MongoDB |

### Part 4 — React + Tailwind CSS

| # | Module | What you'll learn |
|---|--------|-------------------|
| 15 | [React + Tailwind Mastery](15-react-tailwind/) | Utility-first styling: spacing/typography/colors, flex & grid, responsive design, hover/focus states, dark mode, and a capstone dashboard — 5 lessons where you build each UI to match a live target |

## Running tests

Exercise checks use Node's built-in test runner (no framework needed):

```bash
npm test                      # run all exercise tests
npm test -- 03-core-modules   # run tests for one module
```

Tests will fail until you complete the exercises — that's the point. Make them green!

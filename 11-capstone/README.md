# 11 — Capstone: Task Manager API

Time to build something real, **on your own**. No examples here — just a spec and a test suite. This is how you cement everything from modules 01–10.

## The project

A Task Manager REST API. Implement it in `starter/app.js` (structure it however you like — consider a `routes/` folder like module 10's example).

A task looks like:

```json
{ "id": 1, "title": "Learn Express", "done": false, "priority": "high" }
```

- `priority` is one of: `"low"`, `"medium"`, `"high"` (default `"medium"`)
- `done` defaults to `false`
- ids start at 1 and increment

## Required endpoints

| Endpoint | Behavior |
|---|---|
| `GET /tasks` | 200, all tasks. Supports `?done=true/false` and `?priority=high` filters (combinable). |
| `GET /tasks/:id` | 200 the task, or 404 `{"error":"Task not found"}` |
| `POST /tasks` | 201 created task. `title` required (400 `{"error":"title is required"}`). Invalid priority → 400 `{"error":"priority must be low, medium, or high"}` |
| `PATCH /tasks/:id` | 200 updated task. Accepts any subset of `title`, `done`, `priority` (validated as above). 404 if missing. |
| `DELETE /tasks/:id` | 204, or 404 |
| `GET /stats` | 200 `{"total":n,"completed":n,"pending":n}` |

## Check your work

```bash
cd 11-capstone && npm test
```

(The capstone has its own test command since `starter/` isn't an `exercises/` folder.)

Run it manually too:

```bash
node starter/server.js
curl -X POST http://localhost:3000/tasks -H 'Content-Type: application/json' -d '{"title":"Ship it","priority":"high"}'
```

## Stretch goals (no tests — explore!)

- Persist tasks to a JSON file with `fs/promises` (module 03) so they survive restarts.
- Add a request-logging middleware (module 09).
- Add `GET /tasks?sort=priority`.

A reference implementation is in `solution/` — resist peeking until you're done!

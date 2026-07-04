# 14 — MERN Capstone: Full-Stack Task Manager

Everything comes together: a **React** frontend talking to an **Express** API backed by **MongoDB**, all running on **Node**. That's MERN.

```
Browser ── React (Vite, port 5173) ── /api proxy ──> Express (port 3000) ──> MongoDB (Mongoose)
```

## Run the reference app

Terminal 1 — the API (uses in-memory MongoDB automatically; set `MONGODB_URI` to use a real one):

```bash
cd 14-mern-capstone/server
npm install    # first time only
npm start
```

Terminal 2 — the React app:

```bash
cd 14-mern-capstone/client
npm install    # first time only
npm run dev    # open the printed localhost URL
```

Add, complete, and delete tasks in the browser — every action round-trips through Express into MongoDB.

## How the pieces connect

1. **`client/vite.config.js`** proxies `/api/*` requests to `http://localhost:3000` — so the React code just calls `fetch('/api/tasks')`.
2. **`server/src/app.js`** mounts the tasks router at `/api/tasks` and handles errors.
3. **`server/src/models/Task.js`** defines the Mongoose schema — validation lives here.
4. **`client/src/App.jsx`** holds the tasks in `useState`, loads them with `useEffect`, and re-fetches after each mutation.

## Your challenge: extend it

The real learning is in modifying a full-stack app. Do these end-to-end (schema → API → UI):

1. **Priority** — add a `priority` field (`low`/`medium`/`high`, default `medium`) to the Task schema, accept it in POST, show it in the UI with a `<select>`.
2. **Edit titles** — add a `PATCH` handler for `title` and an edit button in the UI.
3. **Filters** — support `GET /api/tasks?done=true` on the server and add All / Active / Done filter buttons in React.
4. **Stats bar** — add a `GET /api/stats` endpoint (like module 11) and show "2 of 5 done" above the list.
5. **Deploy it** (stretch) — MongoDB Atlas (free) + Render/Railway for the server + the client built with `npm run build`.

## Verify the server with tests

```bash
cd 14-mern-capstone/server && npm test
```

Congratulations — you've built and extended a full MERN application. 🎓

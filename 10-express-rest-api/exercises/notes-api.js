// EXERCISE: build a full CRUD API for notes.
// Check your work with: npm test -- 10-express-rest-api
const express = require('express');

// TODO: implement createApp() — return an Express app (do NOT .listen()) with
// an in-memory notes store. A note looks like: { id: 1, text: 'buy milk' }.
// Ids start at 1 and increment. Each app instance gets a fresh store.
//
//   GET    /notes        -> 200, array of all notes
//   GET    /notes/:id    -> 200, the note — or 404 {"error":"Note not found"}
//   POST   /notes        body {"text":"..."}
//                        -> 201, the created note
//                        -> if text is missing/empty: 400 {"error":"text is required"}
//   PUT    /notes/:id    body {"text":"..."}
//                        -> 200, the updated note
//                        -> 400 if text missing, 404 if note doesn't exist
//   DELETE /notes/:id    -> 204, empty body — or 404 {"error":"Note not found"}
//
// Hints:
// - app.use(express.json()) first!
// - req.params.id is a string: convert with Number()
// - 204 responses: res.status(204).end()
function createApp() {
  const app = express();
  // your code here
  return app;
}

module.exports = { createApp };

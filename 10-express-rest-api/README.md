# 10 — Express REST API

Build a real CRUD API the way production apps are structured.

## REST conventions

| Method + Path | Action | Success status |
|---|---|---|
| `GET /books` | list all | 200 |
| `GET /books/:id` | get one | 200 (or 404) |
| `POST /books` | create | **201** |
| `PUT /books/:id` | replace/update | 200 |
| `DELETE /books/:id` | delete | **204** (no body) |

## Structuring with Routers

Don't put every route in one file. `express.Router()` lets you group routes and mount them:

```js
// routes/books.js
const router = express.Router();
router.get('/', listBooks);      // note: paths are relative
router.post('/', createBook);
module.exports = router;

// app.js
app.use('/books', require('./routes/books'));
```

## Error handling

An **error-handling middleware** has FOUR arguments. Express calls it whenever a handler throws or calls `next(err)`:

```js
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message });
});
```

Register it **last**, after all routes.

## Run the example (a complete working API)

```bash
node examples/books-api/server.js
```

Then try (in another terminal):

```bash
curl http://localhost:3000/books
curl -X POST http://localhost:3000/books -H 'Content-Type: application/json' -d '{"title":"Dune","author":"Frank Herbert"}'
curl http://localhost:3000/books/1
curl -X PUT http://localhost:3000/books/1 -H 'Content-Type: application/json' -d '{"title":"Dune Messiah","author":"Frank Herbert"}'
curl -X DELETE http://localhost:3000/books/1 -i
```

## Exercises

Complete `exercises/notes-api.js` — a full CRUD API for notes — then:

```bash
npm test -- 10-express-rest-api
```

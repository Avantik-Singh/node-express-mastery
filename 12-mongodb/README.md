# 12 — MongoDB & Mongoose (the M in MERN)

MongoDB is a **document database**: instead of rows in tables, you store JSON-like **documents** in **collections**. It pairs naturally with Node because documents ≈ JavaScript objects.

```
SQL           MongoDB
-----------   -----------
table      →  collection
row        →  document
column     →  field
```

## Mongoose

Mongoose is the standard MongoDB library for Node. It adds **schemas** (structure + validation) on top of MongoDB's flexible documents.

```js
const mongoose = require('mongoose');

// 1. Connect
await mongoose.connect('mongodb://localhost:27017/myapp');

// 2. Define a schema + model
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  year: { type: Number, min: 0 },
});
const Book = mongoose.model('Book', bookSchema); // -> "books" collection

// 3. CRUD
const book = await Book.create({ title: 'Dune', author: 'Herbert' });
await Book.find({ author: 'Herbert' });        // all matches
await Book.findById(book._id);                 // by id
await Book.findByIdAndUpdate(id, { year: 1965 }, { new: true });
await Book.findByIdAndDelete(id);
```

Key facts:
- Every document gets a unique `_id` (an ObjectId, not a number).
- `Model.find(filter)` supports operators: `{ year: { $gte: 1960 } }`, `$lt`, `$in`, `$regex`...
- Validation errors throw — catch them and return 400s in your API.

## Running the examples without installing MongoDB

This repo uses `mongodb-memory-server` — a real MongoDB that runs in memory, downloaded automatically. No install or setup needed (first run downloads ~80MB once).

```bash
node examples/01-crud.js
node examples/02-queries-validation.js
```

(For real projects you'd run a local MongoDB or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and connect with a `MONGODB_URI` env var.)

## Exercises

Complete `exercises/movie-store.js`, then:

```bash
npm test -- 12-mongodb
```

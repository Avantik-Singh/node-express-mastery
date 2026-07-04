const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { Movie, addMovie, topMovies, rateMovie } = require('./movie-store');

let mongod;

before(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

after(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

beforeEach(async () => {
  await Movie.deleteMany({});
});

test('Movie schema validates required fields and defaults', async () => {
  const movie = await addMovie({ title: 'Inception', year: 2010 });
  assert.strictEqual(movie.title, 'Inception');
  assert.strictEqual(movie.rating, 5); // default

  await assert.rejects(() => addMovie({ year: 2010 })); // missing title
  await assert.rejects(() => addMovie({ title: 'Old', year: 1800 })); // year too small
  await assert.rejects(() => addMovie({ title: 'Bad', year: 2000, rating: 11 })); // rating > 10
});

test('topMovies filters by rating and sorts descending', async () => {
  await addMovie({ title: 'A', year: 2000, rating: 9 });
  await addMovie({ title: 'B', year: 2001, rating: 6 });
  await addMovie({ title: 'C', year: 2002, rating: 8 });

  const top = await topMovies(7);
  assert.deepStrictEqual(top.map((m) => m.title), ['A', 'C']);
});

test('rateMovie updates and returns the new document', async () => {
  const movie = await addMovie({ title: 'Dune', year: 2021, rating: 7 });
  const updated = await rateMovie(movie._id, 9);
  assert.strictEqual(updated.rating, 9);

  const fresh = await Movie.findById(movie._id);
  assert.strictEqual(fresh.rating, 9);
});

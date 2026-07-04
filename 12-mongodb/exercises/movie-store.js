// EXERCISE: build a Mongoose model and data-access functions for movies.
// Check your work with: npm test -- 12-mongodb
// (First run downloads an in-memory MongoDB — be patient.)
const mongoose = require('mongoose');

// TODO 1: define a movie schema and model named 'Movie' with fields:
//   - title:  String, required
//   - year:   Number, required, min 1888
//   - rating: Number, min 0, max 10, default 5
// Export the model as Movie.
const Movie = null; // replace with your model

// TODO 2: create and return a new movie document.
async function addMovie({ title, year, rating }) {
  // your code here
}

// TODO 3: return all movies with rating >= minRating,
// sorted by rating descending. Hint: .find({...}).sort({...})
async function topMovies(minRating) {
  // your code here
}

// TODO 4: update the movie's rating by id and return the UPDATED document.
// Hint: { new: true }
async function rateMovie(id, rating) {
  // your code here
}

module.exports = { Movie, addMovie, topMovies, rateMovie };

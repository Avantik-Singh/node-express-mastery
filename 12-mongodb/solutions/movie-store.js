const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: Number, required: true, min: 1888 },
  rating: { type: Number, min: 0, max: 10, default: 5 },
});

const Movie = mongoose.model('Movie', movieSchema);

async function addMovie({ title, year, rating }) {
  return Movie.create({ title, year, rating });
}

async function topMovies(minRating) {
  return Movie.find({ rating: { $gte: minRating } }).sort({ rating: -1 });
}

async function rateMovie(id, rating) {
  return Movie.findByIdAndUpdate(id, { rating }, { new: true });
}

module.exports = { Movie, addMovie, topMovies, rateMovie };

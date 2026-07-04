// Full CRUD lifecycle with Mongoose, using an in-memory MongoDB.
// Run: node examples/01-crud.js
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  year: Number,
});
const Book = mongoose.model('Book', bookSchema);

async function main() {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  console.log('Connected to in-memory MongoDB');

  // CREATE
  const dune = await Book.create({ title: 'Dune', author: 'Frank Herbert', year: 1965 });
  await Book.create({ title: 'Neuromancer', author: 'William Gibson', year: 1984 });
  console.log('Created:', dune.title, 'with _id', dune._id.toString());

  // READ
  const all = await Book.find();
  console.log('All books:', all.map((b) => b.title));

  const found = await Book.findById(dune._id);
  console.log('Found by id:', found.title);

  // UPDATE ({ new: true } returns the updated doc instead of the old one)
  const updated = await Book.findByIdAndUpdate(dune._id, { year: 1966 }, { new: true });
  console.log('Updated year:', updated.year);

  // DELETE
  await Book.findByIdAndDelete(dune._id);
  console.log('After delete, count =', await Book.countDocuments());

  await mongoose.disconnect();
  await mongod.stop();
}

main().catch(console.error);

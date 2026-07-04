// Query operators and schema validation.
// Run: node examples/02-queries-validation.js
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, enum: ['food', 'tech', 'books'] },
  inStock: { type: Boolean, default: true },
});
const Product = mongoose.model('Product', productSchema);

async function main() {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());

  await Product.create([
    { name: 'Laptop', price: 999, category: 'tech' },
    { name: 'Coffee', price: 5, category: 'food' },
    { name: 'Node Book', price: 29, category: 'books', inStock: false },
    { name: 'Keyboard', price: 49, category: 'tech' },
  ]);

  // Query operators
  const cheap = await Product.find({ price: { $lt: 50 } });
  console.log('Under $50:', cheap.map((p) => p.name));

  const tech = await Product.find({ category: 'tech' }).sort({ price: -1 });
  console.log('Tech, priciest first:', tech.map((p) => `${p.name} ($${p.price})`));

  const available = await Product.find({ inStock: true, price: { $gte: 40 } });
  console.log('In stock and >= $40:', available.map((p) => p.name));

  // Validation: bad data throws before touching the database
  try {
    await Product.create({ name: 'Freebie', price: -1, category: 'junk' });
  } catch (err) {
    console.log('Validation rejected bad product:');
    for (const [field, e] of Object.entries(err.errors)) {
      console.log(`  ${field}: ${e.message}`);
    }
  }

  await mongoose.disconnect();
  await mongod.stop();
}

main().catch(console.error);

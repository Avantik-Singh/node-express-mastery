const mongoose = require('mongoose');
const { createApp } = require('./app');

async function main() {
  let uri = process.env.MONGODB_URI;

  if (!uri) {
    // No real MongoDB configured — spin up an in-memory one for development.
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    uri = mongod.getUri();
    console.log('No MONGODB_URI set — using in-memory MongoDB (data resets on restart)');
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  const app = createApp();
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`API on http://localhost:${port}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

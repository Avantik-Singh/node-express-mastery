// Entry point: create the app and start listening.
// Keeping app creation separate from listening makes the app testable.
const { createApp } = require('./app');

const app = createApp();
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Books API on http://localhost:${port}`));

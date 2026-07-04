// EXERCISE: build a small Express app.
// Check your work with: npm test -- 09-express-basics
const express = require('express');

// TODO: implement createApp() — return an Express app (do NOT .listen()) with:
//
// 1. GET /hello
//    -> 200 JSON: {"message":"Hello, world!"}
//
// 2. GET /hello/:name
//    -> 200 JSON: {"message":"Hello, <name>!"}   e.g. /hello/Ada -> "Hello, Ada!"
//
// 3. POST /sum   (remember app.use(express.json()) to parse the body!)
//    body: {"numbers":[1,2,3]}
//    -> 200 JSON: {"sum":6}
//    -> if body.numbers is not an array: 400 JSON: {"error":"numbers must be an array"}
//
// 4. A middleware applied to ALL routes that sets the response header
//    "X-Powered-By-Me" to "node-express-mastery".
//    Hint: res.set('X-Powered-By-Me', '...') then next()
function createApp() {
  const app = express();
  // your code here
  return app;
}

module.exports = { createApp };

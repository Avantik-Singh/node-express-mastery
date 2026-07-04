// EXERCISE: build a tiny HTTP API with raw Node (no Express yet!).
// Check your work with: npm test -- 07-http-server
const http = require('node:http');

// TODO: implement createServer() — return (do NOT .listen()) an http server that:
//
//   GET /ping
//     -> 200, Content-Type: application/json, body: {"message":"pong"}
//
//   GET /echo?text=hello
//     -> 200, JSON body: {"echo":"hello"}
//     -> if the text query param is missing: 400, {"error":"text is required"}
//     Hint: new URL(req.url, 'http://localhost') and .searchParams.get('text')
//
//   anything else
//     -> 404, {"error":"Not found"}
function createServer() {
  // your code here
}

module.exports = { createServer };

function greet(name) {
  return `Hello, ${name}!`;
}

function greetFromArgv(argv) {
  return argv.slice(2).map(greet);
}

module.exports = { greet, greetFromArgv };

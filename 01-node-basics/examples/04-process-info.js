// The process object tells you about the running program.
console.log('Process id:', process.pid);
console.log('Platform:', process.platform);
console.log('Current working directory:', process.cwd());
console.log('Memory usage (MB):', (process.memoryUsage().rss / 1024 / 1024).toFixed(1));

// process.exit(code) ends the program. 0 means success, non-zero means error.
// Uncomment to see the script stop early:
// process.exit(1);
console.log('This line runs because we did not exit early.');

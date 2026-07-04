const os = require('node:os');

console.log('Platform:', os.platform());
console.log('CPU cores:', os.cpus().length);
console.log('Total memory (GB):', (os.totalmem() / 1024 ** 3).toFixed(1));
console.log('Free memory (GB):', (os.freemem() / 1024 ** 3).toFixed(1));
console.log('Home directory:', os.homedir());
console.log('Uptime (minutes):', (os.uptime() / 60).toFixed(0));

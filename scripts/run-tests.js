// Runs exercise tests for all modules, or one module if a folder name is given.
// Usage: npm test              -> all modules
//        npm test -- 04-async  -> just that module
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const filter = process.argv[2];

const modules = fs
  .readdirSync(root)
  .filter((d) => /^\d{2}-/.test(d))
  .filter((d) => !filter || d === filter || d.includes(filter));

if (modules.length === 0) {
  console.error(`No module matches "${filter}"`);
  process.exit(1);
}

let failed = false;
for (const mod of modules) {
  const testDir = path.join(root, mod, 'exercises');
  if (!fs.existsSync(testDir)) continue;
  const testFiles = fs.readdirSync(testDir).filter((f) => f.endsWith('.test.js'));
  if (testFiles.length === 0) continue;
  console.log(`\n=== ${mod} ===`);
  const result = spawnSync(
    process.execPath,
    ['--test', ...testFiles.map((f) => path.join(testDir, f))],
    { stdio: 'inherit' }
  );
  if (result.status !== 0) failed = true;
}
process.exit(failed ? 1 : 0);

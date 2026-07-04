// ES Modules: the .mjs extension tells Node to use import/export syntax.
import { add, multiply } from './04-esm-math.mjs';
import subtract from './04-esm-math.mjs'; // default export

console.log('2 + 3 =', add(2, 3));
console.log('4 * 5 =', multiply(4, 5));
console.log('10 - 4 =', subtract(10, 4));

import fs from 'fs/promises';

let a = await fs.readFile('example2.txt');

let b = await fs.writeFile('example2.txt', 'this is amazing coding journey at this point of time');
console.log(a.toString());
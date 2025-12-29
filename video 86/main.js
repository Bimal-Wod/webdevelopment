// const { createServer } = require('node:http');
// const fs = require('fs');

// const hostname = '127.0.0.1';
// const port = 3000;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/html');
//   res.end('<h1>Hello World</h1>\n');
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

// import { a, b, sum } from './mymodules.js';
import multiply from './mymodules.js';

console.log('Multiplication of x and y:', multiply(5, 10));
// 
// console.log('Value of a:', a);
// console.log('Value of b:', b);
// console.log('Sum of a and b:', sum(a, b));

// const s = require('./mymodule2.js');

// console.log('Multiplication of x and y:', s(5, 10));

// console.log('Value of c:', s);

// (function(eexports, require, module, __filename, __dirname) { 'use strict'; } );
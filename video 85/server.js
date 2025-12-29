// console.log("Server is starting...");

var slugify = require("slugify");

let a =slugify("some String!");
console.log(a);

const b = slugify("some string", '_');
console.log(b);
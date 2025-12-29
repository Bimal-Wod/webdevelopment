console.log("hello, i am bimal wod what's your name?");
var name = "bimal wod";
console.log("my name is " + name);
// var is global scope
let fruit = "mango";
console.log("my fruit is " + fruit);
// let is block scope
const pi = 3.14;
console.log("value of pi is " + pi);
// const is constant value

let x = 5;
let y = 22.4;
let z =" i am a string";
let isTrue = true;
let p = null;
let q= undefined;
console.log(x, y, z, isTrue, p, q);
console.log(typeof(x), typeof(y), typeof(z), typeof(isTrue), typeof(p), typeof(q));


// object in javascript
let person = {
    firstName: "bimal",
    "ID": 101,
    lastName: "wod",
    age: 22,
}
console.log(person);
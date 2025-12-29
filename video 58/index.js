function greet(name) {
    console.log("hey i am "+ name +"  and what about you");
    console.log("hey i am "+ name + "  and i am fine, thank you!");
    console.log("hey i am "+ name +"  and what are you doing these days");
    console.log("hey i am "+ name +"  and node js is really interesting.");
}


greet("Alice");greet("Bob");
greet("Charlie");greet("Diana");greet("Eve"); 


// function add(a, b) {
//     return a + b;
// }
// console.log(add(5, 10));
// console.log(add(20, 30));
// console.log(add(100, 200));

function add(a, b, c=8) {
    return a + b + c;
}
console.log(add(5, 10));
console.log(add(20, 30));
console.log(add(100, 200,6));


const fucn1 =(x)=>{
    console.log("This is an arrow function with one parameter: " + x);
}
fucn1("Test Parameter");
fucn1(42);

const func2 = () => {
    console.log("This is an arrow function with no parameters.");
}
// console.log("this is factorial calcualation");

// const factorial = (n) => {
//   if (n < 0) {
//     return "Factorial is not defined for negative numbers";
//   }else if (n === 0 || n === 1) {
//     return 1;
//   } else {
//     return n * factorial(n - 1);
//   }
// };

// const number = 5;
// const result = factorial(number);
// console.log(`The factorial of ${number} is ${result}`);

// const factorials =(num=>
// {

// }
// )
let n = 5;
function factorial(n) {
    let arr = Array.from(Array(n+1).keys());
    console.log(arr.slice(1));
    let c =arr.slice(1).reduce((acc, val) => 
        {
            return acc * val
        });

    console.log(c);
}


factorial(n);
// var a = console.log("enter the first nbr:")
// var b = console.log("enter the second nbr:")

// if(Math.random()>0.1){
//     console.log("this is right calculator");

// }

// else{
//     if ("+"=="+") {
        
    
//     function sub(a, b){
//         return a-b;
//     }
// }
//     if ("*"=="*") {
        
    
//     function sum(a, b){
//         return a+b;
//     }
// }
//     if ("-"=="-") {
        
    
//     function divid(a, b){
//         return a/b;
//     }
// }
//     if ("/"=="/") {
        
    
//     function squar(a, b){
//         return a**b;
//     }
// }
// }
//     console.log("this is wrong calculator" + sub(a, b));
//     console.log("this is wrong calculator" + sum(a, b));
//     console.log("this is wrong calculator" + divid(a, b));
//     console.log("this is wrong calculator" + squar(a, b));


var a = prompt("enter the first nbr:")
var c = prompt("enter the operator:")
var b = prompt("enter the second nbr:")

var randomValue = Math.random();
var obj = {"+":"-",
"-":"+",
"*":"/",
"/":"*"
};

if(randomValue > 0.1){
    console.log(`the result is ${a} ${c} ${b}`);
    alert(`the result is: ${eval(`${a} ${c} ${b}`)}`);
}
else{
    c= obj[c];
    alert(`the result is: ${eval(`${a} ${c} ${b}`)}`);
}
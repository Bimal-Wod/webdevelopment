console.log("this is the mrf tutorial")

let arr =[20,30,40,50,60]
// let newarr =[]

// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newarr.push(element ** 2);

// }


let newarr = arr.map((element, index, array) =>{
    return element ** 2
});

console.log(newarr);

// const greaterthan30 = arr.filter((element) =>{
//     return element > 30
// });

const greaterthanthirty =(element) => {
    if(element > 30){
        return true;
    }
    return false;
}



console.log(arr.filter(greaterthanthirty));

let sum = arr.reduce((accumulator, currentvalue) =>{
    return accumulator + currentvalue;
})
console.log(sum);

let red = (a, b)=>{
    return a + b;
}
console.log(arr.reduce(red));

Array.from("harshit")
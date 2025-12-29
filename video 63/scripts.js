console.log(" this is the arrays tutorial") 

let arr =["apple", "mango", "grapes"]
console.log(arr)
console.log(arr.length)
// accessing the elements of array
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
// replacing the elements of array
arr[1]="banana"
console.log(arr)
console.log(typeof arr)

console.log(arr.toString())
arr.push("orange") // adds orange to the last
console.log(arr)
arr.unshift("papaya") // adds papaya to the first
console.log(arr)
arr.pop() // removes last element
console.log(arr)
arr.shift() // removes first element
console.log(arr)
arr[1]="kiwi" // replaces 1th index with kiwi
console.log(arr)
delete(arr[1]) // deletes 1th index but does not replace it
console.log(arr)
// let b=[1,2,3,4,5]
// let b=[1,2,3,4,5]
// c=[6,7,8,9
// ]
// d=[1,2,3,4,5,6,7,8,9]
// c.concat(b,d)
// console.log(c)

// let newarr=b.join("_") // joins the elements of array with _
// console.log(newarr)
let a = prompt("enter the first number")
let b = prompt("enter the second number")
 
let sum = parseInt(a)+parseInt(b)

if (isNaN(a)||isNaN(b)){
    throw SyntaxError("this is not alllowed")
}

let x=5;

function main(){

    try {
        console.log("The sum is ",sum*x)
        return true
        
    } catch (error) {
        console.log("error is came")
        return false
    }
   finally{
       
       console.log("files are closed and db connection also closed")
    }
    
}

let c= main()
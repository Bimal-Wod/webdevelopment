alert("are you sure you want to proceed?");

// document.querySelector(".box").style.backgroundColor = "blue";
var a= prompt("enter your name");
console.log(a);

var b= confirm("are you sure you want to proceed?");
if(b==true){
    console.log("user wants to proceed");
}
else{
    console.log("user cancelled the action");
}
document.title="js started";
document.body.style.backgroundColor="lightgrey";
let button = document.getElementById("btn");

button.addEventListener("dblclick", ()=>{
    let box = document.querySelector(".box").innerHTML ="<b>clicked the button</b> and changed the text";
})

button.addEventListener("contexmenu", ()=>{
  alert("Right click is disabled on this button");
})
button.addEventListener("keydown", (e)=>{
console.log(e);})
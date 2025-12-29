console.log("hello bimal")

// document.getElementById("b").style.color = "grey"
// document.getElementById("c").style.color = "grey"
// document.getElementById("d").style.color = "grey"
// document.getElementById("e").style.color = "grey"
// document.getElementById("f").style.color = "grey"


// document.getElementById("b").style.backgroundColor = "red"
// document.getElementById("c").style.backgroundColor = "green"
// document.getElementById("d").style.backgroundColor = "blue"
// document.getElementById("e").style.backgroundColor = "yellow"
// document.getElementById("f").style.backgroundColor = "pink"

let boxes = document.querySelector(".container").children

function getRandomColor(){
    let val1 = Math.ceil(0+Math.random()*255);
    let val2 = Math.ceil(0+Math.random()*255);
    let val3 = Math.ceil(0+Math.random()*255);
    return `rgb(${val1},${val2},${val3  })`
}

Array.from(boxes).forEach(e=>{
    e.style.backgroundColor = getRandomColor();
    e.style.color = getRandomColor();
})
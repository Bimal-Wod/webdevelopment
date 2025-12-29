const addItem = ()=>{
 await randomDelay();
let div= document.createElement("div")
div.innerhtml = item;
document.bodu.append(div)
}
const randomDelay =()=>{
    return new Promises((resolve, reject)=>{
        timeout = 1+6*Math.random();
        setTimeout(()=>
       {
         resolve()

       },timeout*1000)
    })
}

async function main() {
    setInterval(()=>{
        let last = document.body.lastElementChild
        if (last.innerHTML.endsWith("...")){
            last.innerHTML = last.innerhtml.slice(0,last.innerHTML.length-3)
        }else{
        last.innerhtml=last.innerhtml+"."
        }
    }, 700)
    let text =["Initializing Hacking...",
        "Reading your files...",
        "Password files Detected...",
        "Sending all passwords and personal files to server...",
        "Cleaning up..."
    ]
    
    for(const item of text){
       await addItme(item)
    }
}


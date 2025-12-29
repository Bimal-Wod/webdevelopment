console.log('hello bimal what are doing');

// alert('do you want this');

let prom1 = new Promise((resolve, reject) => {
    let a = Math.random() 
    if (a < 0.5) {
        reject('no random number less than 0.5');
    }
    else{
    setTimeout(() => {
        console.log('Yes i am done');
        resolve("prom1 resolved");
    }, 2000);
    }
    });
let prom2 = new Promise((resolve, reject) => {
    let a = Math.random() 
    if (a < 0.5) {
        reject('no random number less than 0.5 2');
    }
    else{
    setTimeout(() => {
        console.log('Yes i am done 2');
        resolve("prom1 resolved 2");
    }, 2000);
    }
    });

    let p3 = Promise.all([prom1,prom2])

    p3.then((a)=>{
        console.log(a)
    }).catch(e=>{
        console.log('bimal',e);
        
    })


// prom1.then((value) => {
//     console.log("We are in then block");
//     console.log(value);
// }).catch((error) => {
//     console.log("We are in catch block");
//     console.log(error);
// } );  
        


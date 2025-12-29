async function get() {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve(45)
        }, 1000);

    })  
}
function sum(a,b,c) {   
    return a+b+c
}
(async function set() {
        // let a = await get();
        // console.log(a)
        // let b = await get();
        // console.log(b)

        // let [x, y,...rest] =[1,5,5,66,54,]
        // console.log(x,y,rest)

        let obj={
            a:1,
            b:3,
            c:2
        }
         let {a,b}=obj
         console.log(a,b)

         let arr =[1,3,4]
        //  console.log(arr[0]+arr[1]+arr[2])
         console.log(sum(...arr))
    
})()
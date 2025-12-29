// let obj={
//     a:1,
//     b:"bimal"
// }

// console.log(obj)

// let animale={
//     eats:"true"
// }
// let rabbit={
//     jumps : "false"
// }
// rabbit._proto_=animale;

class Animal{
    constructor(name){
        this.name=name
        console.log("Object is created")
    }
    eats() {
        console.log("we are eating")
    }
    jumps(){
        console.log("we are eating")
    }
}
class Lion extends Animal {
     constructor(name){
        
        super(name)
        console.log("Object is created....")
    }
     eats() {
        super.eats()
        console.log("we are eating")
    }
}

let a = new Animal("bikki")
console.log(a)

let l = new Lion("sher")
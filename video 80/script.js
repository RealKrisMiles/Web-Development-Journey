//  let obj={
//     a:1,
//     b:"kris",
//  }

//  let animal = {
//     eats:true
//  }
//  let rabbit={
//     jumps:true
//  }

//  rabbit.__proto__=animal


        //CLASS

class animal{
    constructor(Name){
        this.Name= Name
        
    }
    eat(){
        console.log("kha rah hoo")
    }
    jumps(){
        console.log("khuud rah hoo")
    }
}
// class lion{
//     roar(){
//         console.log("roars lions")
//     }
// }

class lion extends animal{
    constructor(Name){
        super(Name)
        this.Name=Name
    }
    roar(){

        console.log("roars lions")
    }
    eat(){
        console.log("kha rah hoo222")
    }
}

let a = new animal("bunny")
console.log(a)

let l = new lion("shera")
console.log(l)

        //Prototypes in JS

// const student ={
//     fullNmae:"rajath",
//     marks: 94.3,
//     printMarks: function () {
//         console.log("marks = ", this.marks) //when this is used in onject , this means of same object
//     }
// }



            //Classes and constructors in JS

// class toyotaCar{
//     constructor(brand,milege){
//         console.log("creating new object")
//         this.brand=brand;
//         this.milege=milege;
//     }
//     start(){
//         console.log("start")
//     }

//     stop(){
//         console.log("stop")
//     }

//     setBrand(brand){
//         this.brandName = brand
//     }
// }

// let fortuner = new toyotaCar("fortuner",10);//construtor
// fortuner.setBrand("fortuner");
// let lexus = new toyotaCar("lexus",12);//construtor
// lexus.setBrand("lexus");


      //  Inheritance in JS   
      

// class Parent{
//     hello(){
//         console.log("hello")
//     }
// }

// class child extends Parent{

// }

// let obj = new child


// class person {
//     constructor(){
//         this.species = "homo"
//     }
//     eat(){
//         console.log("eat")
//     }

//     sleep(){
//         console.log("Sleep")
//     }
//     work(){
//         console.log("working")
//     }
// }

// class engineer extends person{
//     work(){
//         console.log("working")
//     }
// }

// let Rajath = new engineer()

        //SuperKeybaord

        // class person {
        //     constructor(){
        //         console.log("enter parent construtor")
        //         this.species = "homo"
        //     }
        //     eat(){
        //         console.log("eat")
        //     }
        

        // }
        
        // class engineer extends person{
        //     constructor(branch){
        //         console.log("enter child construtor")
        //         super()//to invoke parent class constructor
        //         this.branch = branch;
        //         console.log("exit child construtor")
        //     }
        //     work(){
        //         console.log("working")
        //     }
        // }
        
        // let engObj = new engineer("chemical eng")

//Error handler

let a = 5
let b = 6

console.log("this vlause is",a+b)
console.log("this vlause is",a+b)
console.log("this vlause is",a+b)
try{
    console.log("this vlause is",a+x)
}catch(err){
    console.log(err)
}

console.log("this vlause is",a+b)
console.log("this vlause is",a+b)
console.log("this vlause is",a+b)


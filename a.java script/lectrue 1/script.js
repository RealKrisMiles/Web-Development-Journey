console.log("lol")


                             //variables in JS

AGE = 24
console.log(AGE)


name = "Kris"
console.log(name)

X = null
console.log(X)

y = undefined
console.log(y)

isFollow = false

                             //Variable rules//

//1.case sensitive
Kris = 9
kris = 10
console.log(kris)
console.log(Kris)

//2. (space) not allowed . letter , digit, _ and $ allowed
J_name = 2 // right
//J name = 2 // wont read it

//frist letter should be letter , _ or $
//123java = 5 // wrong
_java123 = "ight"

//reserved words cant be used



                       //let, const & var//

//var : variable can be re-declared & updated .A global scope variable

var age = 24;
var age = 26;
var age = 27;
console.log(age)

//let : Variable cannor be re ddeclared but can be updated . A block scope variable

let ageee = 24;
ageee = 26;
ageee = 27;
console.log(age)

//const : variable cannot be re-declared or updated . A block scope variable
const ages=22;
age=24;// wont update




                          //data Types i js//


//primitive DATA//

//number

let a = 23;
console.log(a)

//String
let b = "Kris"
console.log(b)
//Boolean 
isFollow = false
console.log(isFollow)
//Undefined
y = undefined
console.log(y)
//Null
X = null
console.log(X)
//BigInt
let g = BigInt("23134244123")
//Symbol
let s = Symbol("hellow!")

//non - primitive data//

//object - collection of values (key:value)

const obj = {
    namee :"kriss",
    ag : 23,
    hehe : 9393,

}
obj["ag"] = obj["ag"] + 3

obj["namee"] = "Kris"

console.log(obj["namee"])
console.log(obj["ag"])




// practice

const product ={
    title:"ball pen",
    rating : 4,
    offer : 5,
    price : 270
}

console.log(product)





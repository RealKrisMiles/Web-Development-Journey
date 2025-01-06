console.log("hello")
// arithmetic operator

let age = 0;
let grace = 2;
console.log(age + grace)
console.log(age - grace)
console.log(age / grace)
console.log(age * grace)
console.log(age ** grace)
console.log(age % grace)

//if else condition

if(age>18){
    console.log("you can drive")
} else if(age==0){
    console.log("wahhh bhai")
} else {
    console.log("no you cant")
}
//assignment operator
let realage = 3
realage += grace  //(x -= y > x = x+y)
console.log(realage)

let ages = 18
if(ages==18){
    console.log("you can drive")
} else{
    console.log("you can,t")
}

a = 6;
b = 8;
let c = a > b ? (a - b) : (b-a);

// transtle to:
// if(a>b)
// {
//     let c = a -b;
// }else{
//     let c= b + a;
// }
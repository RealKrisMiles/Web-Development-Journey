/* Create a faulty calculator using JavaScript

This faulty calculator does following:
1. It takes two numbers as input from the user
2. It perfoms wrong operations as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

It performs wrong operation 10% of the times

*/

let random = Math.random()
console.log(random)

let a = prompt("Enter the 1st number")
let b = prompt("enter the seconf number")
let c = prompt("enter the operator")

let obj={
    "+":"-",
    "*":"+",
    "-":"/",
    "/":"**",
}

if(random>0.5){
    alert(`hey this is the number ${eval(`${a} ${c} ${b}`)}`)
}else {
    c = obj[c]
    alert(`hey this is the number ${eval(`${a} ${c} ${b}`)}`)
}
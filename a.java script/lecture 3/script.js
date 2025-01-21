

for (let index = 0; index < 5; index++) {
    let a = "apna college"
    console.log(a)

}

//calculate sum of 1 to 5

let sum = 0
let b = 5
for (let i = 0; i <= b; i++) {
    sum = sum +i
   
}
console.log(sum) 

//infinite loop

// for (let index = 0; index > 0; index++) {
//     const element = array[index];
    
// }


//while loop
let i =20
while (i<=5) {
    console.log("hehe")
    i++
    
}

// do while 

do{
    console.log("hehe")
    i++
}while(i<=10)


// for of (used in strings and arrays)

let str = "krisnam"
let size = 0
for (const i of str) {
    console.log(i)
    size++

}
console.log(size)

// for in(used in strings and arrays)

let student={
    name:"kris",
    age :20,
    cgpa:7.5,
    isPass:true,

}


 for (const key in student) {
        console.log("key=",key,"value=",student[key])
    }
 

//strings\

let strs = "kris"

console.log(strs.length)
console.log(strs[0])


// Template literals

let sentence = `this is a template literal`
console.log(typeof sentence)


let objs={
    items: "pen",
    price: 10,
}

console.log("the cost of",objs.items,"is",objs.price)
let output=`the cost of ${objs.items}is${objs.price}`
console.log(output)

//escape character
console.log("kris\nmiles")

//String Methods

let hehe = " Kris MILES"
let hehe2 = "Lol"

console.log(hehe.toUpperCase())
console.log(hehe.toLowerCase())
console.log(hehe.trim())

//slice

console.log(hehe.slice(2,7))

//concat

console.log(hehe.concat(hehe2))

let replace = "krisnei"
console.log(replace.replace("kr","kh"))
console.log(replace.replaceAll("kr","kh"))

//character at

let fuck = "kris"

console.log(fuck.charAt(2))
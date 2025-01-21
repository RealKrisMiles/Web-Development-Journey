let arr = prompt("enter the number you wanna write")
let ar = []

for (let i = 1; i <= arr; i++) {
   
   ar[i] = i
}


console.log(ar)

let sum = ar.reduce((res,cur)=>{
    return res + cur
})
console.log(sum)

let multi = ar.reduce((res,cur)=>{
    return res * cur
})
console.log(multi)
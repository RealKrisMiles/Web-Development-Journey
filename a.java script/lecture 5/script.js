// //function

function myFucntion(){
    console.log("lol")
}

myFucntion() //caling function


function sweert(fuck,n){
    console.log(fuck*n)
}
sweert(3,4) //passing argumrnt

              sum of two numbers

function sum(a,b){
    console.log(a+b)
}

sum(2,2)
sum(2,222)




function sum(a,b){
    s = a + b
    return s
}

console.log(sum(2,3))



        Arrow function of sum
const sum = (a,b)=>{
    return a + b
}
console.log(sum(2,4))


        Arrow function of multiplication
 const multi= (a,b) =>{
    return a*b
 }

 console.log(multi(2,4))



         for each loop in arrays

let arr = ["hello","fuck","what","hell"]

arr.forEach(function some(val,index,arrr){ //each val at each index
console.log(val.toUpperCase(),index,arrr)
})

     arrays method map

let nums = [22,44,55,66]

let newarrs = nums.map((val)=>{
       return val
})
console.log(newarrs)

        fliter array methord


let nums = [22,44,55,66]

let newarr = nums.filter((val)=>{
        return(val%2==0)
})
console.log(newarr)

        reducearray
let arr = [1,2,3,4,5]

const out = arr.reduce((res,cur)=>{
        return res + cur
})
console.log(out)

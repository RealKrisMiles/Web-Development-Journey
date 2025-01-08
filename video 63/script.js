let arr =[1,2,4,5,6] // string is immutable 
arr[0] =88;
// console.log(arr,typeof arr);
// console.log(arr.length);
// console.log(arr[2])
arr.pop(6)
arr.push("lol")
arr.push(10)
arr.shift(1)
arr.unshift(2) // shift k a bhai pop , unshift ka bhai push
delete arr[3]

console.log(arr.toString())
console.log(arr.join(" and "))
arr.pop("6")

arr.push("lol")


let a =[1,2,3]
let b =[4,5,6]
let c = [7,8,9]
console.log(a.concat(b,c))


let z = [3,1,4,6,2]
console.log(z.sort())


let num = [1,2,3,4,5]
console.log(num.splice(1,3,22,33,66))
console.log(num)

let nums = [1,2,3,4,5]
console.log(nums.slice(1,3))
console.log(nums.reverse())
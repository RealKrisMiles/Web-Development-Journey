let student = [85,97,44,37,76,60]
let sum = 0

for (let index = 0; index < student.length; index++) {
    const element = student[index];
    sum = sum + element   
}
console.log(sum)

let no = student.length

let avg = sum / no

console.log(avg)

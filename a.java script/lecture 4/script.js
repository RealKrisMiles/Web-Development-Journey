//ARRAYS

// let marks_student1 = 79;
// let marks_student2 = 39;
// let marks_student3 = 49;
// let marks_student4 = 69;

// let obj ={
//     student1 : 98,
//     student3 : 38,
//     student4 : 58,
// }

let marks = [90,45,23,67,85]
console.log(marks[0])
marks[2] = 66;
console.log(marks[2])
console.log(marks.length)

let students = ["kris","lol","fuck","hehe","kdfojs"]
console.log(students)

let info =["kris", 784,"jdjdjd"]
console.log(info)

        //for loop array
for (let index = 0; index < students.length; index++) {
    const element = students[index];
    console.log(element)
    
}

        //for of

for (const iterator of students) {
    console.log(iterator.toUpperCase())
}


        //Arrays Methods
//(Push(),Pop(),toString())

let student = ["kris","lol","fuck","hehe","kdfojs"]

student.push("raju","ramu")

console.log(student)

let deleted = student.pop("raju")
console.log(student)
console.log(deleted)
console.log(student.toString())


        //Concat,unshift,shift

let marvel =["thor","spiderman"]

let dc =["batman"]

console.log(marvel.concat(dc,student))

console.log(marvel.shift())

        //Slice and splice

console.log(student.slice(2,4))

console.log(student.splice(2,4,"lol","dude"))
console.log(student)

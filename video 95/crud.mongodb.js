use("CrudDb")

// db.createCollection("courses")

// db.courses.insertOne({
//     name:"kris miles",
//     price:200000,
//     assignments:12,
//     projects:45

// })

// db.courses.insertMany([[
//     {
//         "name": "Kris Miles",
//         "price": 200000,
//         "assignments": 12,
//         "projects": 45
//     },
//     {
//         "name": "Jamie Smith",
//         "price": 180000,
//         "assignments": 15,
//         "projects": 40
//     },
//     {
//         "name": "Alex Johnson",
//         "price": 220000,
//         "assignments": 10,
//         "projects": 50
//     },
//     {
//         "name": "Taylor Lee",
//         "price": 210000,
//         "assignments": 20,
//         "projects": 35
//     },
//     {
//         "name": "Morgan Brown",
//         "price": 190000,
//         "assignments": 18,
//         "projects": 42
//     },
//     {
//         "name": "Casey White",
//         "price": 205000,
//         "assignments": 14,
//         "projects": 38
//     },
//     {
//         "name": "Jordan Davis",
//         "price": 215000,
//         "assignments": 13,
//         "projects": 47
//     },
//     {
//         "name": "Taylor Martinez",
//         "price": 195000,
//         "assignments": 17,
//         "projects": 39
//     },
//     {
//         "name": "Skyler Wilson",
//         "price": 225000,
//         "assignments": 11,
//         "projects": 48
//     },
//     {
//         "name": "Reese Anderson",
//         "price": 200000,
//         "assignments": 19,
//         "projects": 44
//     }
// ]
// ])

// let a = db.courses.find({price:200000})
// console.log(a)

// console.log(a.count())

// let b = db.courses.findOne({price:200000})


// console.log(b.count())

//UPDATE

// db.courses.updateOne({price:200000},{$set:{price:100000}})

// db.courses.updateMany({price:200000},{$set:{price:100000}})

//delete

db.courses.deleteMany({price:100000})


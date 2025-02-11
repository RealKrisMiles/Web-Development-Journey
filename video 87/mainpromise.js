import fs from "fs/promises"

let a = await fs.readFile("kris.txt")
let b = await fs.appendFile("kris.txt","\n\n\n this is amazing")
console.log(a.toString(),b)
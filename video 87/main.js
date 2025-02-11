const { error, Console } = require('console')
const fs = require('fs')


console.log("starting")//1  //1
// fs.writeFileSync('kris.txt','hello there cunts')//2 //NA
fs.writeFile("kris2.txt","some thign something",()=>{
    console.log("done") //MOST USED
    fs.readFile("kris2.txt",(error,data)=>{
        console.log(error,data.toString())
    })
}) //NA //3
console.log("ending")//3  //2

        //apending the file
fs.appendFile("kris.txt","kris mmmm",(e,d)=>{
    Console.log(d)
})
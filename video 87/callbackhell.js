
const fs = require('fs')

console.log("starting")//1  //1
// fs.writeFileSync('kris.txt','hello there cunts')//2 //NA
fs.writeFile("kris2.txt","some thign something",()=>{
    console.log("done") //MOST USED
    fs.readFile("kris2.txt",(error,data)=>{
        console.log(error,data.toString())
        //again
        fs.writeFile("kris2.txt","some thign something",()=>{
            console.log("done") //MOST USED
            fs.readFile("kris2.txt",(error,data)=>{
                console.log(error,data.toString())
                //again
                fs.writeFile("kris2.txt","some thign something",()=>{
                    console.log("done") //MOST USED
                    fs.readFile("kris2.txt",(error,data)=>{
                        console.log(error,data.toString())
                        //again
                        fs.writeFile("kris2.txt","some thign something",()=>{
                            console.log("done") //MOST USED
                            fs.readFile("kris2.txt",(error,data)=>{
                                console.log(error,data.toString())
                                //again
                            })
                        })
                    })
                })
            })
        })
    })
}) //NA //3
console.log("ending")
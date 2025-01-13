console.log("promises");

let prom1 = new Promise((resolve ,reject) =>{
    let b = Math.random();
    console.log(b)
    if(b < 0.5){
        reject("lol you fucked")
    } else{
        setTimeout(()=>{
            console.log("hello there")
            resolve("harry")          
        },3000)
    }

})
let prom2 = new Promise((resolve ,reject) =>{
    let b = Math.random();
    console.log(b)
    if(b < 0.5){
        reject("lol you fucked 22")
    } else{
        setTimeout(()=>{
            console.log("hello there 2")
            resolve("harry 2")          
        },1000)
    }

})

let p3 = Promise.all([prom1],[prom2])
p3.then((a)=>{
    console.log(a)
}).catch((e)=>{

console.log(e)
})
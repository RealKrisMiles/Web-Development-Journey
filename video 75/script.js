console.log("harry is a hacker")
console.log("Rohan is a hecker")

setTimeout(() => {
    console.log("i am inside set time out")
    
}, 2000);
setTimeout(() => {
    console.log("i am inside set time out 2 ")
    
}, 2000);

console.log("the end")


const fn =()=>{
    console.log("nothing")
}
const callback  = (arg, fn)=>{
    console.log(arg)
    fn()
}

const loadScript = (src, callback)=>{
    let sc = document.createElement("Script");
    sc.src = src;
    sc.onload = callback("harry",fn);
    document.head.append(sc)

    }
loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js", callback)


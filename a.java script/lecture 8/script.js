let btn = document.createElement("button")

btn.color="red"
btn.backgroundColor="black"
btn.innerText="click me"
console.log(btn)

let doc = document.querySelector("span").prepend(btn)

console.log(doc)

document.querySelector(".box").addEventListener("click",(e)=>{
    alert("i AM box")
    e.stopPropagation()
    document.querySelector(".box").innerText="you craeted"

})
document.querySelector(".container-box").addEventListener("click",(e)=>{
    alert("container-box")
    e.stopPropagation()
})
document.querySelector(".container").addEventListener("click",(e)=>{
    alert("container")
    e.stopPropagation()
})
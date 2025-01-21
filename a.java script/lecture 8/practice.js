let btn = document.createElement("button")

btn.color="red"
btn.backgroundColor="black"
btn.innerText="click me"
console.log(btn)

let doc = document.querySelector("span").prepend(btn)

let somet = document.querySelector("button")
console.log(somet)

somet.addEventListener("toggle",(e)=>{
        document.getElementsByClassName(".container").style.backgroundColor="black"

})
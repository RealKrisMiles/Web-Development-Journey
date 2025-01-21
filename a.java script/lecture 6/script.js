let he = document.body.querySelector("h2")

console.log(he.innerText)
he.append(" from Apna College student")
let some = document.body.childNodes[3].innerText ="lol"
console.log(some)
let some2 = document.body.childNodes[5].innerText ="dfgfdsf"
console.log(some2)
let some3 = document.body.childNodes[7].innerText ="dfsf"
console.log(some3)

let btn = document.createElement("button")
btn.innerText ="click me"
btn.style.color ="white"
btn.style.backgroundColor ="red"


let doc = document.body.querySelector("div").append(btn)

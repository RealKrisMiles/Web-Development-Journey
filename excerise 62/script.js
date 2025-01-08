
function adjective(){
    let a = "crazy"
    let b ="amazing"
    let c ="fire"
    let random = Math.floor(Math.random()*3)
console.log(random)

    if(random==1){return a}
   else if(random==2){return b}
    else if(random ==3){return c}
}

console.log(adjective())

function ShopName(){
    let a = "Engine"
    let b ="Food"
    let c ="Garments"
    let random = Math.floor(Math.random()*3)
console.log(random)

    if(random==1){return a}
   else if(random==2){return b}
    else if(random ==3){return c}
}
console.log(ShopName())
function Another(){
    let a = "Bros"
    let b ="Limited"
    let c ="Hub"
    let random = Math.floor(Math.random()*3)
console.log(random)

    if(random==1){return a}
   else if(random==2){return b}
    else if(random ==3){return c}
}
console.log(Another())

console.log(`this is your card`,adjective(),ShopName(),Another())
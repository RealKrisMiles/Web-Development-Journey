// console.log("hello")
// let fac = prompt("factorial number :")
// let ans = 1;

// for (let i = 0; i < fac; i++) {
//     ans = ans*(fac-i)
//     console.log(ans)
// }
// console.log(ans)

let fac = 6

function factorial(number){
    let arr = Array.from(Array(number+1).keys())
    console.log(arr.slice(1,))
    let c = arr.slice(1,).reduce((a,b)=>{
        return a*b
    })
    return c
}
factorial(fac)
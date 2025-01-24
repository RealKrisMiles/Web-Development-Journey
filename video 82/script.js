        //IIFE


// async function sleep(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(45)
//         },1000)
//     })
// }


// (async function main(){
// let a = await sleep()
// console.log(a)
// let b = await sleep()
// console.log(b)
// })()//iife


        //destructing

// (async function main(){
//     let [x,y,...rest] = [1,5,23,5,78]
//     console.log(x,y,rest)
//     })()

//for object

// (async function main(){
//     let obj = {
//         a:1,
//         b:3,
//         c:4
//     }
//     let {a,b} = obj
//     console.log(a,b)
//      })()



            //spread Syntax
// function sum(a,b,c){
//     return a+b+c
// }
// (async function main(){

//     let arr = [1,4,6]
//     // console.log(arr[0]+arr[1]+arr[2])
//     console.log(sum(arr[0],arr[1],arr[2]))
//     console.log(sum(...arr))
//      })()


            //HOSTING'
//hosting refers to the process where by the interpreter appears to move the declaration to the top of the code before execution

//variables can thus be referenced before they are decleared in java script

//VAR EXAMPLE
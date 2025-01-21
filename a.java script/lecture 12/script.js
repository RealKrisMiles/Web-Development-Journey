//asynchronous

// console.log("one")
// console.log("TWO")
// setTimeout((e)=>{
// e = console.log("hehe")
// },2000)
// console.log("three")

// call back

// function sum(a,b){
//     console.log(a+b)
// }

// function calculator(a,b,sumCallback){
//     sumCallback(a,b)
// }

// // calculator(1,2,sum)
// calculator(1,2,(a,b)=>{
//     console.log(a+b)    
// })

//another example 

// const hello =()=>{
//     console.log("after 2 sec exe")
// }

// setTimeout(hello,2000)

        //call back hell

//nesting

// let age = 19
// if(age>=18){
//     if (age>=60){
//         console.log("too old")
//     }else{
//         console.log("mid")
//     }}else{
//         console.log("child")
//     }

// nested loop


// for (let i = 0; i <5; i++) {
//     let str =[]
//     for (let j = 0; j <5; j++) {
//     str[j]= j
    
    
//     }  
//     console.log(str)
// }

    //hell

// function getData(dataId,getNextData){
//     setTimeout(()=>{console.log("get ID",dataId)
//     getNextData()
// },2000)
// }
//CALL 3 exe in 2 sec 
// getData(1)
// getData(2)
// getData(3)
//call back hell
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3,()=>{
//             getData(4,()=>{
//                 getData(5)
//             })
//         })
//     })
// })

        //to over come call back hell we use promise

// let promise = new Promise((resolve,reject)=>{
//     console.log("i am a promise")
//     reject("SOME ERROR OCCURRED")
// })

// let promise = new Promise((resolve,reject)=>{
//     console.log("i am a promise")
//     resolve("resolved")
// })

// function getData(dataId,getNextData){
//     return new Promise((resolve, reject) => {
//         //resolve("success")
//         reject("error")
//         setTimeout(()=>{console.log("get ID",dataId)
//     getNextData()
// },2000)
// })
// }

//after the promise is exe than either we use then(if resolved) or catch (if rejected)

// const getPromise= ()=>{
//    return new Promise((resolve,reject)=>{
//         console.log("I am a promise")
//         // resolve("success")
//         rejected("fucked")
//     })
// }

// let promise = getPromise();
// // promise.then(()=>{
// //     console.log("promise fullfilled")
// // })
// promise.catch(()=>{
//     console.log("promise is not fullfilled")
// })

//promise chaining

// function asyncFunc(){
//     return new Promise((resolve,reject)=>{
//         console.log("fetching data...")
//         setTimeout(() => {
//             console.log("heheheh")
//             resolve("success")
//         },3000);
//     })
// }

// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         console.log("fetching data2...")
//         setTimeout(() => {
//             console.log("heheheh2")
//             resolve("success2")
//         },3000);
//     })
// }
// console.log("fetching data1...")
// let p1 = asyncFunc()
// p1.then((res)=>{
//     console.log(res)
//     console.log("fetching data2...")
//     let p2 = asyncFunc2()
// p2.then((res)=>{
//     console.log(res)
// })
// })


//promise chain 2

// function getData(dataId ){
//     return new Promise ((resolve,reject)=>
//     setTimeout(()=>{console.log("get ID",dataId)
//     resolve("good work")
// },2000)

// )
 
// }

// let p1 = getData(1)
// p1.then((res)=>{
//     console.log((res))
//     let p2 = getData(2)
//     p2.then((res)=>{
//         console.log((res))
//     })
// })

// getData(1).then((res)=>{
//     console.log(res)
//     getData(2).then((res)=>{
//         console.log(res)
//         getData(3).then((res)=>{
//             console.log(res)
//         })
//     })
// })

// getData(1).then((res)=>{
//     return getData(2)
// }).then((res)=>{
//     return getData(3)
// }).then((res)=>{
//     console.log(res)
// })


//Async- Await

// async function hello(){
//     console.log("hello")
// }

//1st example
// function api(){
//     return new Promise((resolve,rejected)=>{
//         setTimeout(() => {
//             console.log("data")
//             resolve(200)
//         }, 2000);
//     })
// }

// async function getWeatherData(){
//     await api()
//     await api()
// }


//2nd example
function getData(dataId ){
    return new Promise ((resolve,reject)=>
    setTimeout(()=>{console.log("get ID",dataId)
    resolve("good work")
},2000)

)
 
}

//other way

async function getAllData(){ // to use this we have to call it frist

    await getData(1)
    await getData(2)
    await getData(3)
    await getData(4)
    await getData(5)
}

//to over come tthe call we use IIFE : Immediately Invoked Function Expression

(async function getAllData(){ 

    await getData(1)
    await getData(2)
    await getData(3)
    await getData(4)
    await getData(5)
})()
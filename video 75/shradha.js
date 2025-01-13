// function asyncFunch(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("fucked")
//             resolve("success")
//         },3000)
//     })
// }
// function asyncFunch2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("fucked2")
//             resolve("success")
//         },3000)
//     })
// }
// console.log("futeching dtata")
// let p1 = asyncFunch()
// p1.then((res)=>{
//     console.log(res)
//     console.log("futeching dtata2")
//     let p2 = asyncFunch2()
//     p2.then((res)=>{
//     console.log(res)
// })  
// })




// const getPromise = ()=>{
 
// let promise = new Promise((resolve, reject) => {
//   console.log("i am a fromise")
//   reject("success")
// })
    
// }

// let promise = getPromise();
// promise.then(() =>{
//     console.log("promise is full filled")
// })



// promise.catch(()=>{
//     console.log("fucked")
// })


// let promise = new Promise((resolve, reject) => {
//   console.log("i am a fromise")
//   resolve("success")
// })

// function getData(dataid,getNextData){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             console.log("data",dataid)
//             resolve("success")
//             if (getNextData){
//                 getNextData()
//             }
//         },5000)  
//     })

// }
// //Call back hell
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3)
//     })
// })



// setTimeout(()=>{
//     console.log("hello")
// },5000)

// function sum(a,b){
//     console.log(a+b)
// }

// function calculator(a,b,sumCallback){
//     sumCallback(a,b)
// }

// calculator(1,2 ,sum)

//nested

// let age = 19

// if (age >18){
//     if(age >= 60){
//         console.log("you fucked")
//     } else{
//         console.log("middle")
//     }
// }else{
//     console.log("nothing")
// }

//nestred fro loop

// for (let index = 0; index < 5; index++) {
//     let arry = [];
//     for (let j = 0; j < 5; j++) {
//        arry = arry + j
//        console.log(j)
//     }
//     console.log(arry)
    
// }


// function getData(dataid,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataid)
//         if (getNextData()){
//             getNextData()
//         }
//     },2000)  
// }
// //Call back hell
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3)
//     })
// })

// function getData(dataid, nextdata){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             console.log("data",dataid)            
        
//         resolve("success")
//         if(nextdata){
//             nextdata();
//         }
//     }, 3000);
//     })

// /

// // let d1 = getData(1)
// // d1.then((res)=>{
// //     console.log(res)
// //     getData(2).then((res)=>{
// //         console.log(res)
// //     })
// // })

// getData(1).then((res)=>{
//     return getData(2)
// }).then((res)=>{
//     return getData(3)
// }).then((res)=>{
//     console.log(res)
// })


// function api(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//            console.log("vfgfdsgfd") 
//         }, 2000);
//     })
// }

// async function asyncFunch(){
//     await api()//1st call
//     await api()//2nd call
// }
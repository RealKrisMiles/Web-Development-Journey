// async function getData(){
//    return new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve(455)
//     }, 2000);
//    })
// }
// console.log("loading modules")
// console.log("do something else")
// console.log("load data")

// let data = getData()
     //promise
// data.then((v)=>{
//     console.log("process data")
// console.log("process data2")
// console.log("process data22222")
// })

        //await async
// async function main(){
//     console.log("loading modules")
// console.log("do something else")
// console.log("load data")

// let data = await getData()
//     console.log("process data")
// console.log("process data2")
// console.log("process data22222")
// }

// main()

        //fetch

async function getData(){
   let data = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify({
        title: 'foo',
        body: 'bar',
        userId: 1,
    }),
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
    },
})
      let finData =await data.json()
      return finData
    
}
 
async function main(){
    console.log("loading modules")
console.log("do something else")
console.log("load data")

let data = await getData()
console.log(data)
    console.log("process data")
console.log("process data2")
console.log("process data22222")
}
main()
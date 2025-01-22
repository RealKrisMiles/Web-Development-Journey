// create a hacking simulator which has green background and it shows these messages with random delay of 1 to 7 
// seconds

// initializing hacking...
// readind your files....
// password files detected....
// sending all password and personal files to server..
// cleaning up..



 function main(hehe){
    return new Promise((resolve,reject)=>{
    setTimeout(() => {
        console.log(hehe)
        resolve("success")
    }, 2000);
        
    })

}

(async function hehe(){
    await main("initializing hacking...")
    await main("readind your files....")
    await main("password files detected....")
    await main("sending all password and personal files to server..")
    await main("cleaning up..")

})()



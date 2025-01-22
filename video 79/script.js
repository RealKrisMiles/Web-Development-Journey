let a = prompt("enter 1st number")
let b = prompt("enter 2nd number")
if(isNaN(a)||isNaN(b)){
    throw SyntaxError("sorry this si not allowed")
}
let sum = parseInt(a) + parseInt(b) 

try {
    console.log("the sum is ", sum*x)
} catch (error) {
    console.log("error has occured")
}

//finally clause

finally{
    console.log("files are closed and db connection is being closed ")
}
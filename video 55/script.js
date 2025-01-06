console.log("Hey")

let a = 5; // doing let will make it a lock scoop
a = a +1;// will work
let b =6;
var c ="Kris";// var is global scope
var _a="lol"; //works
// var 55a ="jeje"; //doesnt work as start with number
console.log(a+8+b)
console.log(typeof a,typeof b,typeof c)

// const a1 = 6;
// a1= a1+ 1; // as a1 is constant a1 wont change
{
    let a = 66;
    console.log(a)
}
console.log(a)
// primitive data types

let x = "harry bhai";
let y =22;
let z = 3.44;
const p = true;
let q = undefined;
let r = null;
console.log(x, y, z, p, q, r)
console.log(typeof x,typeof y,typeof z,typeof p,typeof q,typeof r)

//object
let O ={
    name:"kris",
    "job code": 5600,
}
console.log(O)
O.salary="100crores"
console.log(O)
O.salary="500crores"
console.log(O)
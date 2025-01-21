let a = [250,645,300,900,50]
let sum = 0;

for (const val of a) {
    console.log(`value at index ${sum} is ${val}`) 
     a[sum]= val * 0.9
     sum++
    
    
}
console.log(a)
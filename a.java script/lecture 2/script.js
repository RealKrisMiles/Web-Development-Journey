console.log("connected")


//Arithmetic Operation

//  +, -, *, / , modulus, exponentiation, increment(++), decrement(__)


let a = 5
let b = 2

console.log(a+b)
console.log(a*b)
console.log(a/b)
console.log(a-b)
console.log(a%b)
console.log(a**b)

//unary operator
a++;
console.log(a)
b--;
console.log(b)

//assignment operator
//(=,+=,-=,*=,%= **=)

let q = 5
let e = 2

q -= 4;
console.log(q)
q +=5;
console.log(q)

// comparison operator

// (==,!=,===,!==,>,>=,<,<=)

console.log(a==b)
console.log(a===b)
console.log(a!=b)
console.log(a>=b)
console.log(a<=b)

//logical operator

//($$,||,!)

if(a==a && b==b){
    console.log("true")
}else{
    console.log("fucked")
}
if(a==a || b==a){
    console.log("true")
}else{
    console.log("fucked")
}


//Conditional Statements//

//if condition
let color = "Black"
if(color=="black")
{
    console.log("nha brah")
}

if(color=="Black")
{
    console.log("haa brah")
}

// if else condition

let ages = 23;
if (ages<18){
    console.log("cant wont")
    
}else{
    console.log("you can vote")
}

//else if

if (ages<18){
    console.log("cant wont")
    
}else if(ages==23){
    console.log("yea you can")
}else{
    console.log("yea you can2")
}


//Ternary Operator

ages >=18?"adult": "not adult"
console.log(ages)


//Switch statement
let key = "banana"
switch (key) {
    case 'oranges':
        console.log("oranges")
        break;
        case 'mango':
        console.log("mango")
        break;
        case 'banana':
            console.log("banana")
            break;

    default:
        console.log("nothing")
        break;
}

//MDn DOCS HAS ALL THE DOCUMENTATION
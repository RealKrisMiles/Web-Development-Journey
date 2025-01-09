const num = prompt("Enter your number: ");
var ans = 1;
for (var i = 0; i < num; i++) {
   ans = ans*(num-i);
}
console.log(ans);
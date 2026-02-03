console.log("🟢 Exercise 1: Add Two Numbers");

function add(a,b){

  return a+b
}
console.log(add(2,3)); // 5
console.log(add(10, 5)); // 15


console.log("🟢 Exercise 2: Multiply Two Numbe");


function multiply(a, b) {

    return a*b 
}

console.log(multiply(2, 4)); // 8
console.log(multiply(5, 3)); // 15


console.log("🟢 Exercise 3: Say Hello");

function greet(name) {
  
  return `Hello ${name}`
}

console.log(greet("Ali"));
// Hello Ali

console.log(greet("Ahmed"));
// Hello Ahmed


console.log("🟢 Exercise 4: Check Even Number");


function isEven(num) {
  if(num % 2 === 0){
    return true
  }
  return false
}

console.log(isEven(4)); // true
console.log(isEven(7)); // false

console.log("🟢 Exercise 5: Count Array Items");

function countItems(arr) {
  return arr.length
}

console.log(countItems([1, 2, 3])); // 3
console.log(countItems(["a", "b"])); // 2



console.log("🟢 Exercise 6: Find Bigger Number");

function bigger(a, b) {
   let bigger = 0;

   if(a > b){
    bigger = a;
    return a 
   }
   if(b > a ){
    bigger = b
     return b
   }
}

console.log(bigger(5, 10)); // 10
console.log(bigger(20, 3)); // 20








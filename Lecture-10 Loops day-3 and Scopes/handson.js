// Check Prime Number

let N = 29;
let isPrime = N > 1;

for (let i = 2; i * i <= N; i++) {
  if (N % i === 0) {
    isPrime = false;
    break;
  }
}

console.log(N + (isPrime ? " is Prime" : " is Not Prime"));


/* Print Increasing Numbers Pattern
1
1 2
1 2 3
...
*/

let rows = 6;
for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) line += j + " ";
  console.log(line);
}

// Print Right-Aligned Star Pattern 

/*    *
   **
  ***
 ****
*****
 */

let N5 = 5;
for (let i = 1; i <= N5; i++) {
  console.log(" ".repeat(N5 - i) + "*".repeat(i));
}


// Print Inverted Right-Aligned Star Pattern 

/* *****
 ****
  ***
   **
    *
 */

let N4 = 5;
for (let i = 0; i < N4; i++) {
  console.log(" ".repeat(i) + "*".repeat(N4- i));
}


// Fibonacci Series (First N Numbers)

let N3 = 10;
let a = 0, b = 1;
let series = [a, b];

for (let i = 2; i < N3; i++) {
  let next = a + b;
  series.push(next);
  a = b;
  b = next;
}
console.log(series.join(", "));


// Factorial Using Loop

let N2 = 5;
let factorial = 1;
for (let i = 1; i <= N2; i++) factorial *= i;
console.log("Factorial of", N2, "is", factorial);


// Check Palindrome Number
let N1 = 121;
let original = N1;
let reversed1 = 0;

while (N1 > 0) {
  reversed1 = reversed1 * 10 + N1 % 10;
  N1 = Math.floor(N1 / 10);
}

console.log(original, reversed1 === original ? "is Palindrome" : "is Not Palindrome");

// Reverse a String

let str = "aditya";
let reversed = "";
for (let i = str.length - 1; i >= 0; i--) reversed += str[i];
console.log(reversed);


// Print First 10 Odd Numbers Divisible by 5 

let count = 0;
for (let i = 1; count < 10; i++) {
  if (i % 2 !== 0 && i % 5 === 0) {
    console.log(i);
    count++;
  }
}

// Scope Example (let, const, var)

var a1 = 1; 
let b1 = 2; 
const c = 3; 

{
  var x = 10;
  let y = 20;
  const z = 30;
}

console.log(a); 
console.log(x); 

// Check Palindrome Number

let Num  = 121;
let original1 = N;
let reverse = 0;

while (Num> 0) {
  reverse = reverse * 10 + Num % 10;
  Num  = Math.floor(Num / 10);
}

console.log(original, reversed === original ? "is Palindrome" : "is Not Palindrome");





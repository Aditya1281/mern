/* ===============================
   Lecture-07 HandsOn (Loops + Extra)
   Topic: While Loop, For Loop, Short Circuiting
=================================*/

/* Q1: Print "Hi" 10 times using while loop */
let c = 10;
while (c > 0) {
  console.log("Hi");
  c--;
}

/* Q2: Print counting from 1 to 10 using while */
let num = 1;
while (num <= 10) {
  console.log(num);
  num++;
}

/* Q3: Print all even numbers from 1 to 25 using while */
let e = 2;
while (e <= 25) {
  console.log(e);
  e += 2;
}

/* Q4: Countdown from 10 to 1 using while */
let d = 10;
while (d >= 1) {
  console.log(d);
  d--;
}

/* Q5: Print "Hi" 10 times using for loop */
for (let i = 0; i < 10; i++) {
  console.log("Hi");
}

/* Q6: Print counting 1 to 10 using for */
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

/* Q7: Print multiples of 3 up to 50 */
for (let i = 3; i <= 50; i += 3) {
  console.log(i);
}

/* Q8: Print squares of numbers from 20 to 35 */
for (let i = 20; i <= 35; i++) {
  console.log(i * i);
}

/* Q9: Print table of 5 using for loop */
let t = 5;
for (let i = 1; i <= 10; i++) {
  console.log(t + " * " + i + " = " + t * i);
}

/* Q10: Find sum of first 100 numbers */
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("Sum of first 100 numbers: " + sum);

/* ================= Short Circuiting ================= */

// AND (&&) and OR (||) behaviour
const v1 = false && 5;   // false
const v2 = v1 === false && 34; // 34
const v3 = v2 && "67";  // "67"
const v4 = true && v2 == 34 && 45 && v1 == false; // 45 (truthy)
const v5 = (v1 == false && v2 == 34) || (v3 == false && v4 == true);

console.log({ v1, v2, v3, v4, v5 });

/* Q11: Check if a number is truthy or falsy */
let check = Number("23") * 1; // 23
if (check) {
  console.log(check + " is truthy");
} else {
  console.log(check + " is falsy");
}

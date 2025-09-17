/* ---------------------------
   Lecture-06 : Precedence, Associativity & Conditions
   HandsOn Questions
----------------------------*/

/* Q1: Evaluate expression 3 * 4 + (30 / 6) * 5 ** 2 */
let q1 = 3 * 4 + (30 / 6) * 5 ** 2;
console.log("Q1:", q1); // 3*4 + 5*25 = 12 + 125 = 137

/* Q2: Evaluate 3 + 3 ** 4 / 3 ** 2 - (3 * 4) / 6 */
let q2 = 3 + 3 ** 4 / 3 ** 2 - (3 * 4) / 6;
console.log("Q2:", q2);

/* Q3: Evaluate ('123' + 1) * 2 ** 2 - 21 / 7 */
const q3 = ("123" + 1) * 2 ** 2 - 21 / 7;
console.log("Q3:", q3); // "1231" * 4 - 3 = NaN (string * number)

/* Q4: Evaluate '123' + 5 ** 5 / 25 ** 2 / 5 */
const q4 = "123" + 5 ** 5 / 25 ** 2 / 5;
console.log("Q4:", q4);

/* ---------------------------
   Conditional Statements
----------------------------*/

/* Q5: Check if a number is even or odd */
let num = 17;
if (num % 2 === 0) {
  console.log("Q5:", num, "is Even");
} else {
  console.log("Q5:", num, "is Odd");
}

/* Q6: Check voting eligibility */
let age = 16;
if (age >= 18) {
  console.log("Q6: Age", age, "=> Eligible to vote");
} else {
  console.log("Q6: Age", age, "=> Not eligible to vote");
}

/* Q7: Difference between == and === */
let a = "12";
const b = 12;
let d = 12;

if (a == b) {
  console.log("Q7: a == b -> Both have same value");
}

if (b === d) {
  console.log("Q7: b === d -> Both have same value and same type");
}

/* Q8: Grading System */
let score = 73;
if (score >= 80 && score <= 100) {
  console.log("Q8: Grade A");
} else if (score >= 60 && score <= 79) {
  console.log("Q8: Grade B");
} else if (score >= 40 && score <= 59) {
  console.log("Q8: Grade C");
} else {
  console.log("Q8: Fail");
}

/* Q9: Weird expression check (dslr variable) */
const dslr = 4 + "34" * " " / 5; 
console.log("Q9:", dslr); 

/* Q10: Multiply empty string with number */
const empty = " " * 1;
console.log("Q10:", empty); 



/* Q1: Print the name and score of highest scoring student */
let s1 = "Riya", s2 = "Ramesh";
let m1 = 50, m2 = 40;
console.log(m1 > m2 ? s1 + " scored " + m1 : s2 + " scored " + m2);

/* Q2: Check if a number is even or odd using ternary */
let n1 = 11;
console.log(n1 % 2 === 0 ? n1 + " is Even" : n1 + " is Odd");

/* Q3: Check if a number is positive, negative or zero */
let n2 = -5;
console.log(n2 > 0 ? "Positive" : n2 === 0 ? "Zero" : "Negative");

/* Q4: Find the greatest among three numbers */
let a = 25, b = 40, c = 30;
let max3 = a > b ? (a > c ? a : c) : (b > c ? b : c);
console.log("Greatest number is: " + max3);

/* Q5: Find the smallest among three numbers */
let min3 = a < b ? (a < c ? a : c) : (b < c ? b : c);
console.log("Smallest number is: " + min3);

/* Q6: Print grade using if-else ladder */
let score = 67;
if (score >= 80) console.log("Grade A");
else if (score >= 60) console.log("Grade B");
else if (score >= 40) console.log("Grade C");
else console.log("Fail");

/* Q7: Print grade using switch-case with ranges */
switch (true) {
  case (score >= 80): console.log("Switch Grade A"); break;
  case (score >= 60): console.log("Switch Grade B"); break;
  case (score >= 40): console.log("Switch Grade C"); break;
  default: console.log("Switch Fail");
}

/* Q8: Print weekday from 1-7 using switch */
let day = 5;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day number");
}

/* Q9: Check if a year is leap year */
let year = 2024;
console.log(
  (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0))
    ? year + " is Leap"
    : year + " is Not Leap"
);

/* Q10: Check if a character is vowel or consonant */
let ch = "e";
switch (ch.toLowerCase()) {
  case "a": case "e": case "i": case "o": case "u":
    console.log("Vowel"); break;
  default:
    console.log("Consonant");
}

/* Q11: Print max and min of two numbers using Math functions */
let x = 14, y = 9;
console.log("Max: " + Math.max(x, y) + " Min: " + Math.min(x, y));


/* Q12: Nested ternary – check eligibility for driving license */
let age = 16;
console.log(
  age >= 18 ? "Eligible for Driving License"
    : age >= 16 ? "Eligible for Learning License"
    : "Not Eligible at all"
);

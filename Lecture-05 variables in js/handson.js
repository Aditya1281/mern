// Q1: Declare a variable temperature with value 30. Print its type.
let temperature = 30;
console.log("Temperature:", temperature);
console.log("Type of temperature:", typeof temperature);

// Q2: Convert 45 minutes into seconds
const minutes = 45;
const seconds = minutes * 60;
console.log("45 minutes =", seconds, "seconds");

// Q3: Find last digit of 7896
const number1 = 7896;
const lastDigit = number1 % 10;
console.log("Last digit of", number1, "is", lastDigit);

// Q4: Find second last digit of 7896
const numWithoutLast = Math.floor(number1 / 10);
const secondLastDigit = numWithoutLast % 10;
console.log("Second last digit of", number1, "is", secondLastDigit);

// Q5: Find third last digit of 7896
const numWithoutLastTwo = Math.floor(numWithoutLast / 10);
const thirdLastDigit = numWithoutLastTwo % 10;
console.log("Third last digit of", number1, "is", thirdLastDigit);

// Q6: Multiply two strings "12" and "3", also print addition
const str1 = "12", str2 = "3";
console.log('"12" * "3" =', str1 * str2); 
console.log('"12" + "3" =', str1 + str2);

// Q7: Floor and ceil values of 56.89
const decimal = 56.89;
console.log("Floor of 56.89:", Math.floor(decimal));
console.log("Ceil of 56.89:", Math.ceil(decimal));

// Q8: let allows reassignment, const does not
let city = "Delhi";
city = "Mumbai"; // works
console.log("Reassigned let variable city:", city);

const country = "India";
// country = "USA"; 
console.log("Const variable country:", country);

// Q9: Store name and age, print sentence
let myName = "Aditya";
let myAge = 22;
console.log("My name is " + myName + " and I am " + myAge + " years old.");

// Q10: Difference between == and ===
console.log("5 == '5' :", 5 == "5");   
console.log("5 === '5':", 5 === "5"); 

// Q11: Power of 7^3
console.log("7 ** 3 =", 7 ** 3);
console.log("Math.pow(7, 3) =", Math.pow(7, 3));

// Q12: Modulus with negative number
let result = -45 % 7;
console.log("-45 % 7 =", result); 


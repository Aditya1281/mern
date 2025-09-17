

/* Q1: Basic Function - Greet User */
function greetUser() {
  console.log("Hello World");
}
greetUser();
greetUser();

/* Q2: Parameterized Function */
function greetSpecificUser(name) {
  console.log("Hello " + name);
}
greetSpecificUser("Deep");
greetSpecificUser("Anjlesh");

/* Q3: Parameterized with multiple arguments */
function showCheckInTime(name, time) {
  console.log("Hello " + name + ", you checked in at: " + time);
}
showCheckInTime("Mayur", "9pm");
showCheckInTime("Shweta", "10am");

/* Q4: Single function to print multiple messages using parameters */
function welcomeGuest(name, place) {
  console.log("Hello " + name + ", Welcome to our " + place);
}
welcomeGuest("Riya", "App");
welcomeGuest("Pratik", "Website");
welcomeGuest("Deep", "Office");

/* Q5: Function with return statement - Sum of two numbers */
function sum(a, b) {
  return a + b;
}
const sum1 = sum(1, 4);
const sum2 = sum(13, 9);
console.log({ sum1, sum2 });

/* Q6: Function returning undefined if no return */
const sf = greetUser();
console.log({ sf });

/* Q7: Function to find greatest of two numbers */
function max(a, b) {
  return a > b ? a : b;
}
console.log({ m1: max(2, 4), m2: max(19, 23), m3: max(29, 38) });

/* Q8: Function to find minimum of two numbers */
function min(a, b) {
  return a < b ? a : b;
}
console.log({ min1: min(2, 4), min2: min(19, 23), min3: min(29, 38) });

/* Q9: Default parameters - sum of 2 or 3 numbers */
function sum23(a = 0, b = 0, c = 0) {
  return a + b + c;
}
console.log({ sumOfTwoNumbers: sum23(10, 12), sumOfThreeNumbers: sum23(1, 4, 2) });

/* Q10: Nested functions - calculate library fine */
function calculateDays(issuedDate) {
  return 25 - issuedDate; // assuming today = 25th
}
function libraryFine(issuedDate = 0) {
  const daysOfIssuance = calculateDays(issuedDate);
  return daysOfIssuance > 10 ? (daysOfIssuance - 10) * 3 : 0;
}
console.log("Total Fine: " + libraryFine(2));
console.log("Total Fine: " + libraryFine(12));
console.log("Total Fine: " + libraryFine(22));

/* Q11: Function with Rest Operator */
function sumN(a, b, ...c) {
  console.log("First:", a, "Second:", b, "Rest:", c);
}
sumN(1, 3, 1, 3, 4);

/* Q12: Function to reverse a string using return */
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) reversed += str[i];
  return reversed;
}
console.log(reverseString("aditya"));
console.log(reverseString("Deepak"));


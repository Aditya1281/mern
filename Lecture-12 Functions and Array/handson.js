/* ========================== Functions ========================== */

/* Average of 3 numbers */
function averageOfThreeNumbers(a, b, c) {
  return (a + b + c) / 3;
}
console.log("Average of 3,6,9:", averageOfThreeNumbers(3, 6, 9));

/* Factorial of a number */
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let fact = 1;
  for (let i = 2; i <= n; i++) fact *= i;
  return fact;
}
console.log("Factorial of 5:", factorial(5));

/* nCr = n! / (r! * (n-r)!) */
function nCr(n, r) {
  return factorial(n) / (factorial(r) * factorial(n - r));
}
console.log("nCr (5,2):", nCr(5, 2));

/* Voting check */
function canVote(username, userAge) {
  if (userAge >= 18) console.log(username + " is allowed to vote");
  else console.log(username + " is not allowed to vote");
}
canVote("Aditya", 20);
canVote("Deepak", 17);

/* ========================== Arrays ========================== */

/* Absolute difference between sum of odd & even elements */
function absoluteDifference(arr) {
  let sumEven = 0,
    sumOdd = 0;
  for (let num of arr) {
    if (num % 2 === 0) sumEven += num;
    else sumOdd += num;
  }
  return Math.abs(sumEven - sumOdd);
}
console.log(
  "Absolute Difference [1,2,3,4,5,6,7,8]:",
  absoluteDifference([1, 2, 3, 4, 5, 6, 7, 8])
);

/* FizzBuzz */
function fizzBuzz(arr) {
  for (let num of arr) {
    if (num % 3 === 0 && num % 5 === 0) console.log("FizzBuzz");
    else if (num % 3 === 0) console.log("Fizz");
    else if (num % 5 === 0) console.log("Buzz");
    else console.log(num);
  }
}
console.log("FizzBuzz Check:");
fizzBuzz([3, 5, 25, 15, 7, 100, 9, 10, 30]);

/* Updating array element */
let arr = [1, 5, 6, 2, 10];
arr[1] = 7;
console.log("Updated arr:", arr);

/* Insertion */
console.log("arr.push() return value:", arr.push(15)); // returns new length
console.log("arr after push:", arr);

let fruits = ["apple", "banana"];
fruits.push("mango", "grapes", "orange");
console.log("Fruits after push:", fruits);

console.log("arr.unshift() return value:", arr.unshift(-5)); // new length
console.log("arr after unshift:", arr);

let colors = ["blue", "green"];
colors.unshift("red", "yellow", "orange");
console.log("Colors after unshift:", colors);

/* Const array mutation */
const arr1 = [1, 2, 3, 4, 5];
arr1[0] = 10;
console.log("Const array after update:", arr1);

/* Deletion */
console.log("arr.pop() return value:", arr.pop()); // returns deleted element
console.log("arr after pop:", arr);

/* Searching */
console.log("Index of 10:", arr.indexOf(10));
console.log("Index of 15:", arr.indexOf(15));
console.log("Last index of 1:", arr.lastIndexOf(1));
console.log("Includes 6:", arr.includes(6));
console.log("Includes 17:", arr.includes(17));

/* Find and update */
let arr3 = [10, 20, 30, 40, 50];
let target = 10;
let newvalue = 14;
if (arr3.includes(target)) {
  let index = arr3.indexOf(target);
  arr3[index] = newvalue;
}
console.log("Updated arr3:", arr3);

/* ========================== Homework ========================== */
// Q. Write a function to return index of a target element in an array (if not found, return -1)
function findIndex(arr, targetValue) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === targetValue) return i;
  }
  return -1;
}
console.log("Custom findIndex [10,20,30], target=20:", findIndex([10,20,30],20));
console.log("Custom findIndex [10,20,30], target=40:", findIndex([10,20,30],40));

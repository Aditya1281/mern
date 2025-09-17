/* ======================== Array Hands-on ====================== */

let arr = [2, 10, 6, 4, 9];

/* ---------- Slice ---------- */
console.log("Slice Examples:");
console.log(arr.slice(1, 4)); //[10, 6, 4]
console.log(arr.slice(2)); //[6,4,9]
console.log(arr.slice()); //[2,10,6,4,9]
console.log(arr.slice(-3)); //[6,4,9]  <-- Negative index example
console.log("--------------------------------");

/* ---------- Splice ---------- */
console.log("Splice Examples:");
console.log(arr.splice(1, 3)); //[10,6,4]
console.log(arr); //[2,9]
console.log("--------------------------------");

/* ---------- Concat ---------- */
let arr2 = [-3, -4, -10, -8];
console.log("Concat Examples:");
console.log(arr.concat(arr2));
console.log(arr.concat(arr2, [100, 200], [300, 400])); //multiple arrays
console.log("--------------------------------");

/* ============================== Types of Loops ========================= */

arr = [2, 10, 6, 4, 9];

console.log("For Loop:");
for (let i = 0; i < arr.length; i++) console.log(arr[i]);

console.log("For..in Loop:");
for (let index in arr) console.log(arr[index]);

console.log("For..of Loop:");
for (let value of arr) console.log(value);
console.log("--------------------------------");

/* ---------- Prefix Sum ---------- */
// input = [12,4,-8,10] → output = [12,16,8,18]

function prefixSum(array) {
  let result = [];
  let sum = 0;
  for (let value of array) {
    sum += value;
    result.push(sum);
  }
  return result;
}
console.log("Prefix Sum:");
console.log(prefixSum([12, 4, -8, 10]));

let prefixArr = [];
prefixArr[0] = arr[0];
for (let i = 1; i < arr.length; i++) {
  prefixArr[i] = prefixArr[i - 1] + arr[i];
}
console.log(prefixArr);
console.log("--------------------------------");

/* ---------- Swapping values ---------- */
let x = 10,
  y = 20;
console.log("Before Swap:", { x, y });

let temp = x;
x = y;
y = temp;

console.log("After Swap:", { x, y });

/* ES6 Shortcut Swap */
[x, y] = [y, x];
console.log("Swapped Again:", { x, y });
console.log("--------------------------------");

/* ---------- Swap Alternate Elements ---------- */
arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length - 1; i += 2) {
  [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
}
console.log("Odd Length Swap:", arr);

arr = [1, 2, 3, 4, 5, 6];
for (let i = 0; i < arr.length - 1; i += 2) {
  [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
}
console.log("Even Length Swap:", arr);
console.log("--------------------------------");

/* ========= Heterogeneous Array ========= */
arr = [1, 2, "123", 2.344, true, [3, 4, "five", [2, 5, "PrintMe"]]];
console.log("Nested Value:", arr[5][3][2]);
console.log("--------------------------------");

/* ---------- Missing Number Problem ---------- */
// input: arr=[1,2,3,5,6,7,8]
// output: 4

arr = [1, 2, 3, 5, 6, 7, 8];
let n = arr.length + 1;
let sum = (n * (n + 1)) / 2;
let arrSum = 0;
for (let value of arr) arrSum += value;
console.log("Missing Number:", sum - arrSum);

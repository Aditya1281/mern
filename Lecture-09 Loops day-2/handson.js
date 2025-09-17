

/* Q1: Find factorial of N */
let N = 5;
let factorial = 1;

for (let i = 1; i <= N; i++) {
  factorial *= i;
}
console.log("Factorial of " + N + " = " + factorial);

/* Q2: Check if a number is prime (O(N) approach) */
N = 117;
let divisorsCount = 0;

for (let i = 1; i <= N; i++) {
  if (N % i == 0) divisorsCount++;
}

const message = (divisorsCount > 2) ? "Non-prime number" : "Prime number";
console.log(N + " is a " + message);

/* Q3: Print numbers from 100 to 200 but stop at first number divisible by 17 */
const divisor = 17;
for (let i = 100; i <= 200; i++) {
  if (i % divisor == 0) {
    break;  // loop ends immediately
  }
  console.log(i);
}

/* Q4: Print square of all numbers from 1 to 100, skip numbers divisible by 17 */
for (let i = 1; i <= 100; i++) {
  if (i % divisor == 0) continue;
  console.log(i + "^2 = " + (i ** 2));
}

/* Q5: Print all odd numbers from 1 to 200 that are divisible by 5 */
for (let i = 1; i <= 200; i++) {
  if (i % 2 == 0 || i % 5 != 0) continue;
  console.log(i);
}

/* Q6: Print first 10 odd numbers from 1 to 200 divisible by 5 */
let count = 0;
for (let i = 1; i <= 200; i++) {
  if (i % 2 == 0 || i % 5 != 0) continue;
  if (count == 10) break;
  console.log(i);
  count++;
}

/* Q7: Print 10 '*' using a single loop */
N = 10;
let starString = "";
for (let i = 0; i < N; i++) {
  starString += "*";
}
console.log(starString);

/* Q8: Print 10 lines, each line has 10 '*' */
let M = 10;
for (let i = 0; i < M; i++) {
  let line = "";
  for (let j = 0; j < N; j++) {
    line += "*";
  }
  console.log(line);
}

/* Q9: Print this pattern
1 2 3 4 5 6
(repeated 6 times)
*/
N = 6;
M = 6;
for (let i = 0; i < M; i++) {
  let numString = "";
  for (let j = 0; j < N; j++) {
    numString += (j + 1) + " ";
  }
  console.log(numString);
}

/* Q10: Pattern A
*****
****
***
**
*
*/
for (let i = 5; i >= 1; i--) {
  let line = "";
  for (let j = 0; j < i; j++) {
    line += "*";
  }
  console.log(line);
}

/* Q11: Pattern B
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
1 2 3 4 5 6
*/
for (let i = 1; i <= 6; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += j + " ";
  }
  console.log(line);
}

/* Q12: Demonstrate do-while loop executes at least once */
do {
  console.log("Hi, I'm do while loop!!");
} while (false);


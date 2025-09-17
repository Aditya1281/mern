/* write a function to find the average of three numbers */

function averageOfThreeNumbers(a, b, c){
    return(a +b +c)/3;

}
console.log(averageOfThreeNumbers(3,6,9));


/* write a function to find the factorial of a number */

function factorial(n){
    if(n===0 || n===1){
        return 1;
    }
    let fact = 1;
    for(let i = 2; i<=n; i++){
        fact *=i;
    }
    return fact;
}
console.log(factorial(5));  


/*  write a program for nCr
nCr = n! / r! * (n-r)
*/
function factorial(n){
    if(n===0 || n===1){
        return 1;
    }
    let fact = 1;
    for(let i = 2; i<=n; i++){
        fact *=i;
    }
    return fact;
}
function nCr(n,r){
    return factorial(n) / (factorial(r) * factorial(n-r));
}
console.log(nCr(5,2));  

/* Function that is going to be called for multiple users
to check if they can vote baed on age */

function canVote(username, userAge){
    if(userAge >= 18)console.log(username + "is allowed to vote");
    else console.log(username + "is not allowed to vote");
}

canVote ("Aditya", 20);
canVote ("Deepak", 17); 


/* =============================ARRAY======================== */

/*const arr =[1,2,3,4,5,6,7,8,];
n = arr.length;
let sum = sumOfArray(arr, n);

function sumOfArray(arr){
    let n = arr.length;
    let sum = 0;
    for(let i = 0; i<n; i++){
        sum += arr[i];

    }
    return sum;
}
*/

/* Question
find the absolute differenece of (sum of all odd elemennts) and (sum of all even elements).
*/

function absoluteDifference(arr){
    let sumEven = 0;
    let sumOdd = 0;
    for(let i = 0; i<arr.length; i++){
        if(arr[i] % 2 === 0) 
            sumEven += arr[i];
        else
            sumOdd += arr[i];
    }
    return Math.abs(sumEven - sumOdd);

} 
console.log(absoluteDifference([1,2,3,4,5,6,7,8]));


/* FizzBuzz problem
you're given an array, write a function which print in below manner
- if there's a multiple of 3, print Fizz
- if there's a multiple of 5, print Buzz
- if there's a multiple of both 3 and 5, print FIzzBuzz
*/
const arr2 =[3, 5, 25 , 15, 7,100, 9, 10, 30];
n = arr2.length;
fizzBuzz(arr2);

function fizzBuzz(arr2){
    for(let i = 0; i < arr2.length; i++){
        if(arr2[i] % 3 === 0 && arr2[i] % 5 === 0) console.log("FizzBuzz");
        else if(arr2[i] % 3 === 0) 
            console.log("Fizz");
        else if(arr2[i] % 5 === 0) 
            console.log("buzz");
        else console.log(arr2[i]);

    }

}


arr = [1,5,6,2,10];
arr[1] = 7;
console.log({arr});

/* Insertion in Array */
// insert at end
console.log("arr.push() return value:", arr.push(15)); // they retuern the new lemgth of arr
// h.w. how to insert multiple elements using push()

let fruits = ["apple", "banana"];

fruits.push("mango", "grapes", "orange");

console.log(fruits);



// insert at begining 
console.log("arr.unshift() resturn value:", arr.unshift(-5)); // 
// h.w. how to insert multiple element using unshift

let colors = ["blue", "green"];


colors.unshift("red", "yellow", "orange");

console.log(colors);



/* arr1 is a const variable but still,
we're able to change the value of it, as it's a non-primitive data type
*/

const arr1 = [1,2,3,4,5];
arr1[0] = 10;
// arr1 =[23, 34,56, 59]; // this is wrong, this violets the cost constant property 


/* Deletions in Arrays */
// deletion at end 
arr.pop()// h.w. --> find out what it returs

/* Searching in Array */
/* 
h.w.--> write a function to return the index of a target element element 
function findIndex (arr, targetValue){

___

code
___

return indexOfTargetValue;
}
if targetValue doesn't exist in array, then return -1
 consider uniques elements in aaray 

*/

/*  inbuilt method to find the first index */
console.log("index of 10 in Array ", arr.indexOf(10)); // returns index if 10 is present
console.log("index of 10 in Array ", arr.indexOf(15)); // returns -1 if 15 doesn't exist in array


 /* inbuilt method to find the first index */

console.log("last index of 1 in Arr:", arr.lastIndexOf(1));

/* inbuilt method to check if an element is present or not */
console.log(arr.includes(6));
console.log(arr.includes(17));


// find and update the value of element in an array
let arr3 = [10,20,30,40,50];
let target = 10;
let newvalue = 14;
if(arr3.includes(target)){
    let index = arr3.indexOf(target);
    arr3[index] = newvalue;
}
console.log({arr3});
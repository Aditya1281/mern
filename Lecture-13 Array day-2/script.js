/* ========================Continuing Array ====================== */

let arr = [2,10,6,4,9];


/* Slice */

console.log(arr.slice(1,4)); //[10, 6, 4]
console.log(arr.slice(2));
console.log(arr.slice());

/* h.w.--> check what happens if values passed in slice() are negative */


/* Spilce */

console.log(arr.splice(1,3)); 
console.log(arr);

/* concat */
let arr2 = [-3,-4,-10,-8];
console.log(arr.concat(arr2));

/* h.w.--> how to concatenate multiple arrays */

/* ==============================Types of Loops======================== */

//the basic loop
for(let i = 0; i<arr.length; i++)
    console.log(arr[i]);

// for..in loop
for(let index in arr)
    console.log(arr[index]);

// console.log(typesof index) --> types of index here is "string".


/* for... of loop */
for(let value of arr)
    console.log(value);

/* write a function which prints the prefix sum of an array 

// input = [12,4,-8,10]
// output = [12,16,8,18]
*/
/* function prefixSum(array){
    let result =[];
    let sum = 0;
    for(let value of array){
        sum += value;
        result.push(sum);

    }
    return result;

}
console.log(prefixSum([12,4,-8,10]));
*/

let prefixArr = [];
prefixArr[0] = arr[0];
for(let i = 1; i<arr.length; i++){
    prefixArr[i] = prefixArr[i-1]  + arr[i];

}

console.log(prefixArr);

/* how to swap values of two variables */

let x = 10, y= 20;
console.log({x,y});

let temp = x;
x=y;
y=temp;

console.log({x,y});

/* Swapping two values of an array 
input: arr=[]
*/

/* question swap alternate elements of an array
input 1: arr=[1,2,3,4,5] for odd length arrays
output 1: arr=[2,1,4,3,5]
*/

arr=[1,2,3,4,5];





for(let i = 0;
    i<arr.length-1; i+=2){
        let temp = arr[i];
        arr[i]=arr[i+1];
        arr[i+1]=temp;
    }
    console.log(arr);


/* 
input 2: arr=[1,2,3,4,5,6] for even length arrays
ouput 2: arr= [2,1,4,3,6,5]
*/

arr=[1,2,3,4,5,6];
for(let i = 0; i<arr.length-1; i+=2){
    let temp = arr[i];
    arr[i]=arr[i+1];
    arr[i+1]=temp;
}
console.log(arr);


/* ========= heterogenous property of Array in js */

arr = [1,2,"123",2.344,true,[3,4,"five",[2,5,"PrintMe"]]];

//how to print "PrintMe" from above array
console.log(arr[5][3][2]);

/* h.w.-- Que: Given an array of consecutive numbers, but there's on number that's missing, find it
input: arr=[1,2,3,5,6,7,8]
output: 4
*/
arr=[1,2,3,5,6,7,8];
let n =arr.length+1;
let sum =(n*(n+1))/2;
let arrSum =0;
for(let value of arr)
    arrSum += value;
console.log(sum - arrSum);


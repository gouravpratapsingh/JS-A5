console.log("Pattern");
for(let i =0; i<5; i++){
  let str = "";
  for(let j=0; j<=i; j++){
      str += "*";
  }
  console.log(str);
}
console.log("------------------------------------------------");
console.log();
console.log("Q2.Iterate through all numbers from 1 to 45. Print the following: \n For multiples of 3 print “Fizz\”\n For multiples of 5 print “Buzz” \n For multiples of 3 and 5 print \“FizzBuzz\”");
``
for (let i = 1; i <= 45; i++) {
  if (i%3==0 && i%5==0){
    console.log("FizzBuzz");
  }
  else if(i%3==0){
    console.log("Fizz");
  }
  else if(i%5==0){
    console.log("Buzz");
  }  
  else {
    console.log(i);
  }
}
console.log("Q3. Calculate the sum of all the numbers in the following arrayvar numbersArray \= \[1,13,22,123,49\]");
let numbersArray = [1,13,22,123,49];
let sum = calculateSum(numbersArray);
console.log("Sum is: "+sum);


// Function to calculate sum of array elements
function calculateSum(arr) {
  let sum = 0;
  for(let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log("------------------------------------------------");
console.log();

console.log("Q4.Get the sum of two arrays…actually the sum of all their elements. \nP.S. Each array includes only integer numbers. Output is a number too.\nlet arr_1 = [3, 5, 22, 5,  7,  2,  45, 75, 89, 21, 2];\n let arr_2 = [9, 2, 42, 55, 71, 22, 4,  5,  90, 25, 26]; \n//Example output:276 + 351 = 627");

let arr_1 = [3, 5, 22, 5,  7,  2,  45, 75, 89, 21, 2];
let arr_2 = [9, 2, 42, 55, 71, 22, 4,  5,  90, 25, 26];
let sum1 = calculateSum(arr_1);
let sum2 = calculateSum(arr_2);
let totalSum = sum1 + sum2;
console.log("Total Sum is: "+totalSum);
console.log("------------------------------------------------");
console.log();


console.log("Q5.Using a for loop output the elements in reverse order \nlet arr = [43, \"what\", 9, true, \"cannot\", false, \"be\", 3, true];");
let arr = [43, "what", 9, true, "cannot", false, "be", 3, true];
console.log("Array in reverse order:");
let str = "";
for(let i = arr.length-1;i>=0;i--){
  str += arr[i] + " ";
}
console.log(str);
console.log("------------------------------------------------");
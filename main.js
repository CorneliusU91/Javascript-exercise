//Reverse a String: Write a function that reverses a given string.

function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("GoMyCode"))


//Count Characters: Create a function that counts the number of characters in a string.

function countCharacterSting(str) {
    return str.length;
}

//Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

//Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers

function findMax(arr){
    return Math.max(...arr);
}

function findMin(arr){
    return Math.min(...arr);
}

//Sum of Array: Create a function that calculates the sum of all elements in an array.

function sumOfArray(arr){
    let sum = 0; 
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum;
}

//Filter Array: Implement a function that filters out elements from an array based on a given condition

function filterArray(arr, condition) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}

//Factorial: Write a function to calculate the factorial of a given number

function factorial(n){
    let answer = 1;

    for (let i = 1; i <= n; i++){
        answer *= i;
    }
    console.log(`${n}! = ${answer}`);
}

//Prime Number Check: Create a function to check if a number is prime or not.

function isPrime(n) {
  if (n <= 1) return false; // 0 and 1 are not prime
  if (n === 2) return true; // 2 is prime
  if (n % 2 === 0) return false; // exclude even numbers > 2

  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

//Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms

function fibonacci(n) {
  const sequence = [];
  
  if (n <= 0) return sequence;   // No terms
  if (n >= 1) sequence.push(0);  // First term
  if (n >= 2) sequence.push(1);  // Second term

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}
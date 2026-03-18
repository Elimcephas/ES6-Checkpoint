// Tribonacci sequence

function tribonacci(signature,n){
  //your cod // If n is 0, return empty array
  if (n === 0) return [];
  
  // Copy the signature to start the sequence
  let result = signature.slice(0, n);
  
  // Generate sequence until length n
  for (let i = 3; i < n; i++) {
    result[i] = result[i-1] + result[i-2] + result[i-3];
  }
  
  return result;
}

// Vowel count
function getCount(str) {
  let count = 0;
  let vowels = "aeiou";

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
}
  
 return count;
  }

  // Stop gninnipS My sdroW!

  function spinWords(string){
  //TODO Have fun :)
   return string
    .split(" ") // break sentence into words
    .map(word => word.length >= 5 
                 ? word.split("").reverse().join("") 
                 : word)
    .join(" "); // put words back together
}

// Ones and Zeros
function binaryArrayToNumber(arr) {
//   your code
  return parseInt(arr.join(""), 2);
}

// Sort the odd
function sortArray(array) {
  // Return a sorted array.
   // Step 1: Get all odd numbers and sort them
  const odds = array.filter(num => num % 2 !== 0).sort((a, b) => a - b);

  // Step 2: Replace odds in original array with sorted ones
  let oddIndex = 0;
  return array.map(num => {
    if (num % 2 !== 0) {
      return odds[oddIndex++]; // take next sorted odd
    }
    return num; // keep even as is
  });
}
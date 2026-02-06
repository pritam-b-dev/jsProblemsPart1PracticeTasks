// ### Task-4:

// Write a function to find the longest word in a given string.

// sample-input:
// I am learning Programming to become a programmer

// sample-output: Programming

// ---

let str = "I am learning Programming to become a programmer";
console.log(str.split(" "));

function findLargestWord(x) {
  const strToArr = x.split(" ");
  let valueOfFirstIndex = strToArr[0];
  for (let val of strToArr) {
    if (val.length >= valueOfFirstIndex.length) {
      valueOfFirstIndex = val;
    }
  }
  return valueOfFirstIndex;
}

let res = findLargestWord(str);
console.log(res);

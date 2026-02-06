// ### Task-2:
// You are given an array of numbers. Count how many times a number is repeated in the array.

// sample-input:
// numbers = [5,6,11,12,98, 5]

// find: 5

// output: 2

// <br/>

// sample-input:

// numbers = [5,6,11,12,98, 5]

// find: 25

// output: 0

// ----

let numbers = [5, 6, 11, 12, 98, 5];

function find(x) {
  let count = 0;
  for (val of numbers) {
    if (x === val) {
      count++;
    }
  }
  return count;
}
console.log(find(98));

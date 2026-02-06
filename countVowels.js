// ### Task-3:

// Write a function to count the number of vowels in a string.

// ---
let vowels = ["a", "e", "i", "o", "u"];
function countVowels(x) {
  let count = 0;
  for (val of x) {
    if (vowels.includes(val)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("vooweel"));

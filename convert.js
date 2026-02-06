// ### Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.

// ---

function Fahrenheit(celsius) {
  const result = celsius * (9 / 5) + 32;
  return result;
}

const fahrToCels = Fahrenheit(9);
console.log(fahrToCels);

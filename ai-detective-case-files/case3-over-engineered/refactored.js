// Case 3: The Over-Engineered Mess
// The original added 1 to a, b times, so the result was just a + b.
// The variable y was never used, so I removed it.

// I add the two numbers
function addNumbers(a, b) {
  return a + b;
}

// my tests
console.log(addNumbers(2, 3)); // 5
console.log(addNumbers(10, 0)); // 10
console.log(addNumbers(0, 7)); // 7

// careful: with a negative b they are not the same.
// The original loop never runs when b is negative, so it gives back just a.
console.log(addNumbers(5, -2)); // 3 (the original gives 5)

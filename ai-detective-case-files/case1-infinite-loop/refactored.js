// Case 1: The Infinite Loop
// This function tells me if an array has at least one even number.
// The bug: i never went up, so the loop checked the first item forever.

function hasEvenNumber(numbers) {
  // I start at the first position of the array
  let i = 0;

  // I keep going while there are items left to check
  while (i < numbers.length) {
    // if the number divided by 2 leaves nothing, it's even, so I can stop here
    if (numbers[i] % 2 === 0) {
      return true;
    }

    // the fix: I move to the next item, if not the loop never ends
    i++;
  }

  // I checked every item and none was even
  return false;
}

// my tests
console.log(hasEvenNumber([1, 3, 4])); // true
console.log(hasEvenNumber([1, 3, 5])); // false
console.log(hasEvenNumber([2])); // true
console.log(hasEvenNumber([])); // false, the array is empty

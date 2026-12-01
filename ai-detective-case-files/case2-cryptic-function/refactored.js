// Case 2: The Cryptic Function
// This function tells me if a word is a palindrome,
// that means it reads the same from left to right and from right to left (like "level")

function isPalindrome(word) {
  // I turn the word into an array of letters: "abc" -> ["a", "b", "c"]
  const letters = word.split("");

  // I flip the order of the letters: ["c", "b", "a"]
  const reversedLetters = letters.reverse();

  // I join the letters back into one word: "cba"
  const reversedWord = reversedLetters.join("");

  // if the flipped word is the same as the original, it's a palindrome
  // I use === instead of ==, because it's the safer way to compare
  return reversedWord === word;
}

// my tests
console.log(isPalindrome("level")); // true
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("Level")); // false, capital L and small l are not the same

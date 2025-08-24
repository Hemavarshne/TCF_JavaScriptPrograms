function longestWord(sentence) {
  return sentence.split(" ").reduce((longest, word) =>
    word.length > longest.length ? word : longest
  , "");
}
console.log(longestWord("I love programming in JavaScript")); // "programming"

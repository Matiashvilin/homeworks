
let words = ["apple", "banana", "kiwi", "strawberry", "grape", "orange", "fig", "pineapple"];


function filterLongWords(wordList) {
  return wordList.filter(word => word.length > 5);
}

let longWords = filterLongWords(words);

console.log("სრული სია:", words);
console.log("5-ზე მეტი სიმბოლოს სიტყვები:", longWords);

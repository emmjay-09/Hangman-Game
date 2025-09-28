// Script to check if WordList.json and Hints.json match in length and print mismatches
import words from "./wordList.json";
import hints from "./Hints.json";

if (words.length !== hints.length) {
  console.log(`Length mismatch: words=${words.length}, hints=${hints.length}`);
} else {
  console.log(`Both lists have the same length: ${words.length}`);
}

// Print mismatches if any (e.g., empty or suspicious entries)
words.forEach((word, i) => {
  if (!word || !hints[i]) {
    console.log(`Mismatch at index ${i}: word='${word}', hint='${hints[i]}'`);
  }
});

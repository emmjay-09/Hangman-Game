import { useCallback, useEffect, useState } from "react";
import words from "./wordList.json";
import hints from "./Hints.json";
import { HangmanDrawing } from "./components/HangmanDrawing";
import { Keyboard } from "./components/Keyboard";
import { HangmanWord } from "./components/HangmanWord";
import { WordHints } from "./components/WordHints";

function getWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function App() {
  const [currentWord, setCurrentWord] = useState(() => {
    return words[Math.floor(Math.random() * words.length)];
  });

  const currentIndex = words.indexOf(currentWord);

  const currentHint = hints[currentIndex];

  console.log(currentWord);
  console.log(currentIndex);
  console.log(currentHint);

  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const inCorrectLetters = guessedLetters.filter(
    (letter) => !currentWord.includes(letter)
  );

  const isLoser = inCorrectLetters.length >= 6;
  const isWinner = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const addGuessedLetter = useCallback(
    (letter: string) => {
      if (guessedLetters.includes(letter) || isLoser || isWinner) return;
      setGuessedLetters((currentLetters) => [...currentLetters, letter]);
    },
    [guessedLetters, isLoser, isWinner]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key;
      if (!key.match(/^[a-z]$/)) return;
      e.preventDefault();
      addGuessedLetter(key);
    };

    document.addEventListener("keypress", handler);
    return () => {
      document.removeEventListener("keypress", handler);
    };
  }, [guessedLetters]);

  // useEffect{() => {
  //  const handler = (e: KeyboardEvent) => {
  //       const key = e.key;
  // if (key !== "Enter") return
  // setCurrentWord(getWord())
  // e.preventDefault()n
  // setGuessedLetters<[]>
  //     };

  //     document.addEventListener("keypress", handler);
  //     return () => {
  //       document.removeEventListener("keypress", handler);
  //     };
  // }[]}

  return (
    <div
      style={{
        maxWidth: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        margin: "0 auto",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize: "2rem",
          textAlign: "center",
          color: "purple",
        }}
      >
        {isWinner && "Winner! - Refresh to try again"}
        {isLoser && "You lost - Try again"}
      </div>
      <WordHints
       currentWord={currentWord}
       currentHint={currentHint}
        />
      <HangmanDrawing numberOfGuesses={inCorrectLetters.length} />
      <HangmanWord
        reveal={isLoser}
        guessedLetters={guessedLetters}
        currentWord={currentWord}
      />
      <Keyboard
        disabled={isWinner || isLoser}
        activeLetter={guessedLetters.filter((letter) =>
          currentWord.includes(letter)
        )}
        inactiveLetters={inCorrectLetters}
        addGuessedLetter={addGuessedLetter}
      />
    </div>
  );
}

export default App;

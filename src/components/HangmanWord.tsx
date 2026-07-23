type HangmanWordProps = {
  guessedLetters: string[];
  currentWord: string;
  reveal?: boolean;
};

export function HangmanWord({
  guessedLetters,
  currentWord,
  reveal = false,
}: HangmanWordProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        fontSize: "40px",
        justifyContent: "center",
        textTransform: "capitalize",
      }}
    >
      {currentWord.split("").map((letter, index) => {
        return (
          <span
            style={{
              borderBottom: "3px solid black",
              width: "30px",
              paddingBottom: "0",
              marginTop: "0",
              textAlign:"center",
              marginLeft:"10px"
            }}
            key={index}
          >
            <span
              style={{
                visibility:
                  guessedLetters.includes(letter) || reveal
                    ? "visible"
                    : "hidden",
                color:
                  !guessedLetters.includes(letter) && reveal ? "red" : "black",
              }}
            >
              {letter}
            </span>
          </span>
        );
      })}
    </div>
  );
}

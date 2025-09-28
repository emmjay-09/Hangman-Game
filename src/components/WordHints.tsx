type WordHintsProp = {
  currentWord: string;
  currentHint: string;
};
export function WordHints({ currentWord, currentHint }: WordHintsProp) {
  return (
    <div
      style={{
        width: "100%",
        fontSize: "25px",
        background: "whitesmoke",
        textTransform: "capitalize",
      }}
    >
      <h1
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        HINT
      </h1>

      <h2
        style={{
          display: "flex",
          justifyContent: "center",
          fontSize: "30px",
          fontStyle: "italic",
          fontWeight: "1",
        }}
      >
        {currentHint}
      </h2>
    </div>
  );
}

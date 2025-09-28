const HEAD = (
  <div
    style={{
      width: "50px",
      height: "50px",
      borderRadius: "100%",
      border: "10px solid grey",
      position: "absolute",
      top: "40px",
      left: "180px",
    }}
  />
);
const BODY = (
  <div
    style={{
      width: "7px",
      height: "75px",
      background: "grey",
      position: "absolute",
      top: "90px",
      left: "200px",
    }}
  />
);

const RIGHT_ARM = (
  <div
    style={{
      width: "7px",
      height: "60px",
      rotate: "45deg",
      background: "grey",
      position: "absolute",
      top: "80px",
      left: "220px",
    }}
  />
);
const LEFT_ARM = (
  <div
    style={{
      width: "7px",
      height: "60px",
      rotate: "-45deg",
      background: "grey",
      position: "absolute",
      top: "80px",
      left: "180px",
    }}
  />
);

const RIGHT_LEG = (
  <div
    style={{
      width: "7px",
      height: "50px",
      rotate: "135deg",
      background: "grey",
      position: "absolute",
      top: "155px",
      left: "220px",
    }}
  />
);
const LEFT_LEG = (
  <div
    style={{
      width: "7px",
      height: "50px",
      rotate: "-135deg",
      background: "grey",
      position: "absolute",
      top: "155px",
      left: "180px",
    }}
  />
);

const BODY_PART = [HEAD, BODY, RIGHT_ARM, LEFT_ARM, RIGHT_LEG, LEFT_LEG];

type HangmanDrawingProps = {
  numberOfGuesses: number;
};

export function HangmanDrawing({ numberOfGuesses }: HangmanDrawingProps) {
  return (
    <div
      style={{
        position: "relative",
      }}
    >
      {BODY_PART.slice(0, numberOfGuesses)}
      <div
        style={{
          position: "absolute",
          height: "40px",
          width: "6px",
          marginLeft: "200px",
          background: "black",
        }}
      />
      <div
        style={{
          height: "6px",
          width: "130px",
          background: "black",
          marginLeft: "75px",
        }}
      />
      <div
        style={{
          height: "210px",
          width: "6px",
          marginLeft: "75px",
          background: "black",
        }}
      />
      <div
        style={{
          height: "6px",
          width: "150px",
          background: "black",
        }}
      />
    </div>
  );
}

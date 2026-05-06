let gameStatus: "playing" | "gameover" | "won"| undefined;
console.log(gameStatus);

const gameStat: (currentStatus: string) => string = (currentStatus: string) => {
  if (currentStatus === "playing") {
    return "Game is in progress.";
  } else if (currentStatus === "gameover") {
    return "Game over. Try again!";
  } else if (currentStatus === "won") {
    return "Congratulations! You won!";
  } else {
    return "Something went wrong.";
  }
};
console.log(gameStat("playing"));
console.log(gameStat("won"));
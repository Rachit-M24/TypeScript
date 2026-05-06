"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let gameStatus;
console.log(gameStatus);
const gameStat = (currentStatus) => {
    if (currentStatus === "playing") {
        return "Game is in progress.";
    }
    else if (currentStatus === "gameover") {
        return "Game over. Try again!";
    }
    else if (currentStatus === "won") {
        return "Congratulations! You won!";
    }
    else {
        return "Something went wrong.";
    }
};
console.log(gameStat("playing"));
console.log(gameStat("won"));
//# sourceMappingURL=unionAndany.js.map
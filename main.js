let element = document.querySelectorAll(".cell");

let roundCounter = 0;
element.forEach((cell) => {
    cell.addEventListener("click", (event) => {
        if (cell.innerHTML !== "") {
            return;
        }
        fillcell(cell, roundCounter);
        roundCounter++;
        console.log(roundCounter);
        console.log(cell.dataset.cellIndex);
        console.log(cell.innerHTML);
    });
});

let gameStatus = document.querySelector(".game--status");
gameStatus.innerHTML = "It's X's turn";
function fillcell(cell, roundCounter) {
    if (roundCounter % 2 === 0) {
        cell.innerHTML = "X";
        gameStatus.innerHTML = "It's O's turn";
    } else {
        cell.innerHTML = "O";
        gameStatus.innerHTML = "It's X's turn";
    }
}

function restartGame() {
    roundCounter = 0;
    gameStatus.innerHTML = "It's X's turn";
    element.forEach((cell) => {
        cell.innerHTML = "";
    });
}

let restartButton = document.querySelector(".game--restart");
restartButton.addEventListener("click", restartGame);

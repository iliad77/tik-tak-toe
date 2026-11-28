let element = document.querySelectorAll(".cell");

let cells = { 0: "", 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "" };

let roundCounter = 0;

let gameOver = false;

element.forEach((cell) => {
    cell.addEventListener("click", (event) => {
        if (gameOver || cell.innerHTML !== "") {
            return;
        }
        fillcell(cell, roundCounter);
        roundCounter++;
        checkWinner();
        console.log(cells);
    });
});

let gameStatus = document.querySelector(".game--status");
gameStatus.innerHTML = "It's X's turn";
function fillcell(cell, roundCounter) {
    if (roundCounter % 2 === 0) {
        cell.innerHTML = "X";
        cells[cell.dataset.cellIndex] = "X";
        gameStatus.innerHTML = "It's O's turn";
    } else {
        cell.innerHTML = "O";
        cells[cell.dataset.cellIndex] = "O";
        gameStatus.innerHTML = "It's X's turn";
    }
}

function restartGame() {
    roundCounter = 0;
    gameOver = false;
    cells = { 0: "", 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "" };
    gameStatus.innerHTML = "It's X's turn";
    element.forEach((cell) => {
        cell.innerHTML = "";
        cell.style.backgroundColor = "white";
    });
}

function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    if (
        (cells[0] === "X" && cells[1] === "X" && cells[2] === "X") ||
        (cells[3] === "X" && cells[4] === "X" && cells[5] === "X") ||
        (cells[6] === "X" && cells[7] === "X" && cells[8] === "X") ||
        (cells[0] === "X" && cells[3] === "X" && cells[6] === "X") ||
        (cells[1] === "X" && cells[4] === "X" && cells[7] === "X") ||
        (cells[2] === "X" && cells[5] === "X" && cells[8] === "X") ||
        (cells[0] === "X" && cells[4] === "X" && cells[8] === "X") ||
        (cells[2] === "X" && cells[4] === "X" && cells[6] === "X")
    ) {
        gameStatus.innerHTML = "Player X has won!";
        gameOver = true;
    }
    if (
        (cells[0] === "O" && cells[1] === "O" && cells[2] === "O") ||
        (cells[3] === "O" && cells[4] === "O" && cells[5] === "O") ||
        (cells[6] === "O" && cells[7] === "O" && cells[8] === "O") ||
        (cells[0] === "O" && cells[3] === "O" && cells[6] === "O") ||
        (cells[1] === "O" && cells[4] === "O" && cells[7] === "O") ||
        (cells[2] === "O" && cells[5] === "O" && cells[8] === "O") ||
        (cells[0] === "O" && cells[4] === "O" && cells[8] === "O") ||
        (cells[2] === "O" && cells[4] === "O" && cells[6] === "O")
    ) {
        gameStatus.innerHTML = "Player O has won!";
        gameOver = true;
    }
    if (
        cells[0] !== "" &&
        cells[1] !== "" &&
        cells[2] !== "" &&
        cells[3] !== "" &&
        cells[4] !== "" &&
        cells[5] !== "" &&
        cells[6] !== "" &&
        cells[7] !== "" &&
        cells[8] !== ""
    ) {
        gameStatus.innerHTML = "Game ended in a draw";
        gameOver = true;
    }

    winningCombinations.forEach((combination) => {
        const [a, b, c] = combination;
        if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
            element[a].style.backgroundColor = "lightgreen";
            element[b].style.backgroundColor = "lightgreen";
            element[c].style.backgroundColor = "lightgreen";
        }
    });
}

let restartButton = document.querySelector(".game--restart");
restartButton.addEventListener("click", restartGame);

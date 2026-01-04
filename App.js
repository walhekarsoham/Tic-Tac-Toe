let boxes = document.querySelectorAll(".box");
let resetButton = document.getElementById("reset-btn");
let newGamebtn = document.getElementById("new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.getElementById("msg");

let turnO = true;
let count = 0;

let winpatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Reset / New Game
const resetGame = () => {
    turnO = true;
    count = 0;
    enabledBoxes();
    msgContainer.classList.add("hide");
};

// Disable all boxes
const disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable all boxes
const enabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Show Winner
const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

// Show Draw
const showDraw = () => {
    msg.innerText = "Match Draw!";
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

// Box click logic
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;
        count++;
        checkWinner();
    });
});


const checkWinner = () => {
    for (let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1);
            return; // stop further checks
        }
    }

    if (count === 9) {
        showDraw();
    }
};

// Buttons
newGamebtn.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);
let boxes = document.querySelectorAll(".box");
let resetButton = document.getElementById("reset-btn");
let newGamebtn = document.getElementById("new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.getElementById("msg");

let turnO = true;
let count = 0;

let winpatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Reset / New Game
const resetGame = () => {
    turnO = true;
    count = 0;
    enabledBoxes();
    msgContainer.classList.add("hide");
};

// Disable all boxes
const disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable all boxes
const enabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Show Winner
const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

// Show Draw
const showDraw = () => {
    msg.innerText = "Match Draw!";
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

// Box click logic
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;
        count++;
        checkWinner();
    });
});

// Winner / Draw check
const checkWinner = () => {
    for (let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1);
            return; // stop further checks
        }
    }

    if (count === 9) {
        showDraw();
    }
};

// Buttons
newGamebtn.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);

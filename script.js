const gameBoard = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');

let score = 0;
let timer = 60;
let level = 2;
let timerInterval;
let isGameRunning = false;

function generateRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return { r, g, b };
}

function generateSlightlyDifferentColor(color) {
    const offset = 25 - Math.min(Math.floor(level / 2), 20);
    const newR = Math.min(255, color.r + offset);
    const newG = Math.min(255, color.g + offset);
    const newB = Math.min(255, color.b + offset);
    return { r: newR, g: newG, b: newB };
}

function createLevel() {
    gameBoard.innerHTML = '';
    gameBoard.style.gridTemplateColumns = `repeat(${level}, 1fr)`;

    const mainColor = generateRandomColor();
    const differentColor = generateSlightlyDifferentColor(mainColor);

    const differentBoxIndex = Math.floor(Math.random() * (level * level));

    for (let i = 0; i < level * level; i++) {
        const box = document.createElement('div');
        box.classList.add('color-box');
        if (i === differentBoxIndex) {
            box.style.backgroundColor = `rgb(${differentColor.r}, ${differentColor.g}, ${differentColor.b})`;
            box.addEventListener('click', handleCorrectClick);
        } else {
            box.style.backgroundColor = `rgb(${mainColor.r}, ${mainColor.g}, ${mainColor.b})`;
            box.addEventListener('click', handleWrongClick);
        }
        gameBoard.appendChild(box);
    }
}

function handleCorrectClick() {
    if (!isGameRunning) return;
    score++;
    scoreDisplay.textContent = score;
    if (level < 10) { // Max level
        level++;
    }
    createLevel();
}

function handleWrongClick() {
    if (!isGameRunning) return;
    if (score > 0) {
        score--;
        scoreDisplay.textContent = score;
    }
}

function startGame() {
    isGameRunning = true;
    score = 0;
    level = 2;
    timer = 60;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timer;
    startBtn.disabled = true;

    createLevel();

    timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = timer;
        if (timer <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    isGameRunning = false;
clearInterval(timerInterval);
    alert(`Game Over! Your score is ${score}`);
    startBtn.disabled = false;
    gameBoard.innerHTML = '<p>Press "Start Game" to play again!</p>';
    gameBoard.style.gridTemplateColumns = '1fr';
}

startBtn.addEventListener('click', startGame);

// Initial state
gameBoard.innerHTML = '<p>Press "Start Game" to play!</p>';
gameBoard.style.gridTemplateColumns = '1fr';
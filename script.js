// Hämtar allt från HTML-filen
const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const gameArea = document.getElementById('game-area');

let score = 0;
let timeLeft = 15;
let gameActive = false;
let timerInterval;

// Färger som pricken kan byta mellan
const colors = ['crimson', 'orange', 'mediumseagreen', 'purple', 'dodgerblue'];

// Flyttar pricken till en ny plats och byter färg
function moveTarget() {
    const maxX = gameArea.clientWidth - target.clientWidth;
    const maxY = gameArea.clientHeight - target.clientHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    target.style.left = randomX + 'px';
    target.style.top = randomY + 'px';

    // Välj en slumpad färg från listan
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    target.style.backgroundColor = randomColor;
}

// När man klickar på pricken
target.addEventListener('click', () => {
    if (!gameActive) return;

    score++;
    scoreDisplay.textContent = score;
    moveTarget();
});

// Startknappen
startBtn.addEventListener('click', () => {
    score = 0;
    timeLeft = 15;
    gameActive = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    startBtn.disabled = true;

    target.style.display = 'block';
    moveTarget();

    // Räknar ner varje sekund
    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
});

// När tiden är slut
function endGame() {
    clearInterval(timerInterval);
    gameActive = false;
    target.style.display = 'none';
    startBtn.disabled = false;
    alert('Bra jobbat! Du fick ' + score + ' poäng.');
}
}

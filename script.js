let secretNumber = Math.floor(Math.random() * 20) + 1;
let score = 10;

function checkGuess() {
    const guess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");

    if (!guess) {
        message.textContent = "⛔ Enter a number!";
    } else if (guess === secretNumber) {
        message.textContent = "🎉 Correct! You won!";
    } else {
        if (score > 1) {
            message.textContent = guess > secretNumber ? "📈 Too High!" : "📉 Too Low!";
            score--;
            document.getElementById("score").textContent = score;
        } else {
            message.textContent = "💥 Game Over!";
            document.getElementById("score").textContent = 0;
        }
    }
}

function resetGame() {
    score = 10;
    secretNumber = Math.floor(Math.random() * 20) + 1;
    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
}

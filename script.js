let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const userGuess = document.getElementById("userGuess");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

document.getElementById("checkBtn").addEventListener("click", () => {
  const guess = Number(userGuess.value);
  attempts++;

  if (guess < 1 || guess > 100 || isNaN(guess)) {
    message.textContent = "⚠️ Please enter a number between 1 and 100.";
    message.style.color = "red";
  } else if (guess === randomNumber) {
    message.textContent = `🎉 Correct! The number was ${randomNumber}.`;
    message.style.color = "green";
  } else if (guess < randomNumber) {
    message.textContent = "📉 Too low! Try again.";
    message.style.color = "blue";
  } else {
    message.textContent = "📈 Too high! Try again.";
    message.style.color = "orange";
  }

  attemptsText.textContent = `Attempts: ${attempts}`;
  userGuess.value = "";
});

document.getElementById("resetBtn").addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  message.textContent = "";
  attemptsText.textContent = "Attempts: 0";
  userGuess.value = "";
});


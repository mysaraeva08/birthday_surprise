const timerEl = document.getElementById("timer");
const readyBtn = document.getElementById("ready-btn");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popup-text");
const popupBtn = document.getElementById("popup-btn");
const confettiCanvas = document.getElementById("confetti-canvas");

const slices = document.querySelectorAll(".slice");

let timeLeft = 10;
let timer = null;
let gameStarted = false;
let remainingSlices = slices.length;

/* ===== RESET GAME ===== */
function resetGame() {
  clearInterval(timer);
  timeLeft = 10;
  timerEl.textContent = timeLeft;
  gameStarted = false;
  remainingSlices = slices.length;

  slices.forEach(slice => {
    slice.style.display = "none";
    slice.style.opacity = "1";
    slice.style.pointerEvents = "auto";
    slice.onclick = null;
  });
}

/* ===== START GAME ===== */
readyBtn.addEventListener("click", () => {
  if (gameStarted) return;

  gameStarted = true;

  slices.forEach(slice => {
    slice.style.display = "block";
    slice.onclick = () => eatSlice(slice);
  });

  timer = setInterval(countdown, 1000);
});

/* ===== TIMER ===== */
function countdown() {
  timeLeft--;
  timerEl.textContent = timeLeft;

  if (timeLeft <= 0) {
    endGame(false);
  }
}

/* ===== EAT SLICE ===== */
function eatSlice(slice) {
  if (!gameStarted || slice.style.opacity === "0") return;

  slice.style.opacity = "0";
  slice.style.pointerEvents = "none";
  remainingSlices--;

  if (remainingSlices === 0) {
    endGame(true);
  }
}

/* ===== END GAME ===== */
function endGame(win) {
  clearInterval(timer);
  gameStarted = false;

  popup.classList.remove("hidden");

  if (win) {
    popupText.textContent =
      "Congratulations! You’ve won the Eat The Cake game 🎉🍰";
    popupBtn.textContent = "Close";

    confettiCanvas.classList.remove("hidden");


    // 🔥 Confetti burst
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ffb347', '#ffd6a5']
    });

    popupBtn.onclick = closePopup;

    setTimeout(() => {
      closePopup();
    }, 5000);

  } else {
    popupText.textContent = "Oops! You lost 😭 Try again!";
    popupBtn.textContent = "Try Again";

    popupBtn.onclick = () => {
      popup.classList.add("hidden");
      resetGame();
    };
  }
}

/* ===== CLOSE POPUP ===== */
function closePopup() {
  popup.classList.add("hidden");
  confettiCanvas.classList.add("hidden");

  setTimeout(() => {
    resetGame();
  }, 100);
}

/* ===== INIT ===== */
resetGame();

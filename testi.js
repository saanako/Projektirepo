// luodaan DOM elementit
const gameArena = document.querySelector("#arena");
const scoreDisplay = document.getElementById("score");
const startButton = document.getElementById("start-button");
const gameTimer = document.getElementById("timer");

// luodaan roskat
const targetFiles = [
  "trashbag1.png",
  "trashbag2.png",
  "carbattery02.png",
  "ewaste.png",
  "barrel.png",
  "tires.png",
  "plasticbag.png",
];

// luodaan meren eläimet
const sealifeFiles = ["fish.png", "seahorse.png", "turtle.png"];

// luodaan ajastin
let score = 0;
let remainingTargets = 0;
let startTime = null;
let timerInterval = null;
let gameOver = false;

function formatElapsedTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function startGameTimer() {
  if (timerInterval !== null) return;
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const elapsedMs = Date.now() - startTime;
    if (gameTimer) {
      gameTimer.textContent = formatElapsedTime(elapsedMs);
    }
  }, 100);
}

function stopGameTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function resetGameTimer() {
  stopGameTimer();
  startTime = null;
  if (gameTimer) {
    gameTimer.textContent = "00:00";
  }
}

function updateScoreDisplay() {
  if (scoreDisplay) {
    scoreDisplay.textContent = score;
  }
}

function createGameImage(file, typeClass, onItemClick) {
  const img = document.createElement("img");
  img.src = `img/${file}`;
  img.alt = file.replace(".png", "");
  img.classList.add(typeClass);

  img.addEventListener("click", function () {
    if (img.style.display == "none") return;
    if (!startTime) {
      startGameTimer();
    }
    img.style.display = "none";
    onItemClick();
  });

  return img;
}

function startNewGame() {
  score = 0;
  remainingTargets = targetFiles.length;
  updateScoreDisplay();
  resetGameTimer();

  if (!gameArena) {
    console.error("Missing #arena element in HTML.");
    return;
  }

  gameArena.innerHTML = "";

  targetFiles.forEach(function (file) {
    const img = createGameImage(file, "target", function () {
      remainingTargets--;
      score++;
      updateScoreDisplay();
      if (remainingTargets === 0) {
        stopGameTimer();
      }
    });
    gameArena.appendChild(img);
  });

  sealifeFiles.forEach(function (file) {
    const img = createGameImage(file, "sealife", function () {
      score--;
      updateScoreDisplay();
    });
    gameArena.appendChild(img);
  });
}

function handleNewGameClick(event) {
  event.preventDefault();
  startNewGame();
}

if (startButton) {
  startButton.addEventListener("click", handleNewGameClick);
}

startNewGame();

// fetch name from storage
const playerName = localStorage.getItem("playerName");

// if name found, display on website
if (playerName) {
  // Assuming index.html element
  const usernameElement = document.getElementById("username");
  
  if (usernameElement) {
    usernameElement.textContent = playerName;
  }
}

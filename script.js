// luodaan DOM elementit
const gameArena = document.querySelector("#arena");
const scoreDisplay = document.getElementById("score");
const startButtons = document.querySelectorAll(".start-game-trigger");
const gameTimer = document.getElementById("timer");
const bestTimeDisplay = document.getElementById("best-time");

// luodaan start game ja end game popup
const startModal = document.getElementById("start-modal");
const endModal = document.getElementById("end-modal");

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

// tallennetaan paras aika
const BEST_TIME_STORAGE_KEY = "BestTimeMs";

let score = 0;
let remainingTargets = 0;
let gameOver = false;

// luodaan ajastin
let elapsedMs = 0;
let startTime = null;
let timerId = null;

// ajastimen formatointi muotoon minuutit:sekunnit:millisekunnit
function formatElapsedTime(ms) {
  const safeMs = Math.max(0, ms);
  const totalSeconds = Math.floor(safeMs / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  const milliseconds = String(Math.floor((safeMs % 1000) / 10)).padStart(
    2,
    "0",
  );
  return `${minutes}:${seconds}.${milliseconds}`;
}

// start game popup funktio
function showStartModal() {
  if (startModal) {
    startModal.classList.remove("hidden");
  }
}

function hideStartModal() {
  if (startModal) {
    startModal.classList.add("hidden");
  }
}

//end game popup funktio
function showEndModal() {
  if (endModal) {
    endModal.classList.remove("hidden");
  }
}

function hideEndModal() {
  if (endModal) {
    endModal.classList.add("hidden");
  }
}

// funktio pisteiden päivittymiselle
function updateScoreDisplay() {
  if (scoreDisplay) {
    scoreDisplay.textContent = score;
  }
}

// funktio peliajan päivittymiselle
function updateTimerDisplay(ms) {
  if (gameTimer) {
    gameTimer.textContent = formatElapsedTime(ms);
  }
}

//functio parhaan peliajan tallentamiselle, tätä pitää jatkaa
function saveElapsedTime(ms) {
  const roundedMs = Math.round(ms);
  const previousBest = localStorage.getItem(BEST_TIME_STORAGE_KEY);
  if (!previousBest || roundedMs < Number(previousBest)) {
    localStorage.setItem(BEST_TIME_STORAGE_KEY, String(roundedMs));
    updateBestTimeDisplay();
  }
}

//funktio parhaan peliajan näyttämiselle
function updateBestTimeDisplay() {
  if (!bestTimeDisplay) return;
  const savedBestTime = localStorage.getItem(BEST_TIME_STORAGE_KEY);
  bestTimeDisplay.textContent = savedBestTime
    ? formatElapsedTime(Number(savedBestTime))
    : "--:--.--";
}

//funktiot ajastimelle
function startGameTimer() {
  if (timerId !== null || gameOver) return;
  startTime = Date.now();
  timerId = setInterval(() => {
    elapsedMs = Date.now() - startTime;
    if (gameTimer) {
      gameTimer.textContent = formatElapsedTime(elapsedMs);
    }
  }, 100);
}

//ajastimen pysäytys
function stopGameTimer() {
  clearInterval(timerId);
  timerId = null;
}

//ajastimen resetointi uuteen peliin
function resetGameTimer() {
  stopGameTimer();
  startTime = null;
  elapsedMs = 0;
  if (gameTimer) {
    gameTimer.textContent = formatElapsedTime(0);
  }
}

//mitä tapahtuu pelin loppuessa
function endGame() {
  if (gameOver) return;
  gameOver = true;
  stopGameTimer();
  elapsedMs = startTime ? Date.now() - startTime : 0;
  updateTimerDisplay(elapsedMs);
  saveElapsedTime(elapsedMs);
  showEndModal();
}

//pelin kuvien luonti, kuvien klikkauksen event listener
function createGameImage(file, typeClass, onItemClick) {
  const img = document.createElement("img");
  img.src = `img/${file}`;
  img.alt = file.replace(".png", "");
  img.classList.add(typeClass);

  img.addEventListener("click", function () {
    if (gameOver || img.style.display == "none") return; // <-- here
    if (!startTime) {
      startGameTimer();
    }
    img.style.display = "none";
    onItemClick();
  });

  return img;
}

//pelialueen luonti
function setupGameArena() {
  hideEndModal();
  gameOver = false;
  score = 0;
  remainingTargets = targetFiles.length;
  updateScoreDisplay();
  resetGameTimer();

  gameArena.innerHTML = "";
  //roskakuvat pelialueella
  targetFiles.forEach(function (file) {
    const img = createGameImage(file, "target", function () {
      remainingTargets--;
      score++;
      updateScoreDisplay();
      if (remainingTargets === 0) {
        endGame();
      }
    });
    gameArena.appendChild(img);
  });
  //eläinkuvat pelialueella
  sealifeFiles.forEach(function (file) {
    const img = createGameImage(file, "sealife", function () {
      score--;
      updateScoreDisplay();
    });
    gameArena.appendChild(img);
  });
}

//pelin aloitus funktio
function startNewGame(event) {
  if (event) event.preventDefault();
  setupGameArena();
  hideStartModal();
}

//start game painikkeet
startButtons.forEach((btn) => {
  btn.addEventListener("click", startNewGame);
});

//kutsutaan funktiot
setupGameArena();
showStartModal();
updateBestTimeDisplay();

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

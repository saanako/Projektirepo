// luodaan pelialue
const gameArena = document.querySelector("#arena");
// const targets = document.querySelectorAll(".target");
// const sealifeTarget = document.querySelectorAll(".sealife");
const scoreDisplay = document.getElementById("score");
//const currentTimer = document.getElementById("timer");
const startButton = document.getElementById("start-button");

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
//let remainingTargets = 0;
//let elapsedMS = 0;
//let startTime = null;
//let timerID = null;
//let gameFinished = false;

function startNewGame() {
  score = 0;
  updateScoreDisplay();
}

targetFiles.forEach(function (file) {
  const img = document.createElement("img");
  img.src = `img/${file}`;
  img.alt = file.replace(".png", "");
  img.classList.add("target");

  img.addEventListener("click", function () {
    img.style.display = "none";
    score++;
    scoreDisplay.textContent = score;
  });

  gameArena.appendChild(img);
});

sealifeFiles.forEach(function (file) {
  const img = document.createElement("img");
  img.src = `img/${file}`;
  img.alt = file.replace(".png", "");
  img.classList.add("sealife");

  img.addEventListener("click", function () {
    img.style.display = "none";
    score--;
    scoreDisplay.textContent = score;
  });

  gameArena.appendChild(img);
});

// peli logiikka
// targets.forEach(function (target) {
//   target.addEventListener("click", function () {
//     target.style.display = "none";

//     score++;
//     scoreDisplay.textContent = score;
//   });
// });

// sealifeTarget.forEach(function (sealife) {
//   sealife.addEventListener("click", function () {
//     sealife.style.display = "none";
//     score--;
//     scoreDisplay.textContent = score;
//   });
// });

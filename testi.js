const targets = document.querySelectorAll(".target");
const scoreDisplay = document.getElementById("score");

let score = 0;

targets.forEach(function (target) {
  target.addEventListener("click", function () {
    target.style.display = "none";

    score++;
    scoreDisplay.textContent = score;
  });
});

//starting screen logic
// DOM Elements
const gameWindow = document.getElementById("game-window");
const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-button");
const trashCountEl = document.getElementById("trash-count");
const timerEl = document.getElementById("timer");
const bestTimeEl = document.getElementById("best-time");
const leaderboardList = document.getElementById("leaderboard-list");

// Load saved scores on page load
updateLeaderboardUI();

// Event Listeners
startBtn.addEventListener("click", startGame);

function startGame() {
  // 1. Reset State
  trashRemaining = TOTAL_TRASH;
  trashCountEl.textContent = trashRemaining;
  startScreen.classList.add("hidden");

//Game logic
//Generate trash in ocean in random places

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext ("2d");

const scoreEl = document.getElementById("score")
const timerEl = document.getElementById("timer")


let trashObjects = [];
let score = 0;
const targetScore = 20;
let timer = 30;
let gameRunning = true;

let startTime = null;
let elapsedTime = 0;

//Define trash

const imageFiles = ['/static/trashbag1.png', '/static/carbattery02.png', '/static/ewaste.png']
let loadedImages = [];



//download images

imageFiles.forEach(src => {
    let img = new Image ();
    img.src = src;
    loadedImages.push(img);
});

//Generates trash in the ocean

function spawnTrash(){
    if (!gameRunning) return;

    let randomImage = loadedImages [Math.floor(Math.random() * loadedImages.length)];

    let trash = {
        x: Math.random () * (canvas.width -80) + 40,
        y: Math.random () * (canvas.height -80) + 40,
        image: randomImage,
        width: 40,
        height: 40,
        radius: 25

    }; 
    trashObjects.push(trash)
    
}

//listen to mouse
canvas.addEventListener("click", (e) => {
    if (!gameRunning) return; 
    
    //start timer
    if (!startTime) {
        startTime = Date.now();
    }

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    for (let i = trashObjects.length - 1; i >= 0; i --) {
        let t = trashObjects[i];
        let distance = Math.sqrt((mouseX - t.x) ** 2 + (mouseY - t.y) ** 2);
        if (distance < t.radius) {
            trashObjects.splice(i, 1) //remove collected trash
            score ++;
            scoreEl.textContent = score + "/" + targetScore;
        
    // spawn new trash instead

            spawnTrash();

    //check score
            if (score >= targetScore) ;
            gameRunning = false ;
            elapsedTime = ((Date.now() - startTime) / 1000).toFixed(2); //count the final time in seconds

        } 
        break;
     }
    }

    

);

//draw graphics

function draw () {
    ctx.clearRect (0,0, canvas.width, canvas.height);

    //draw trash
    trashObjects.forEach (t => {
        if(t.image.complete){
        ctx.drawImage(t.image , t.x - t.width / 2, t.y - t.height / 2, t.width , t.height  );
        }
    });

    //update timer on screen
    if (gameRunning && startTime) {
        let currentTimer = ((Date.now() - startTime) / 1000) .toFixed(1);
        timerEl.textContent = currentTimer + "s" ;

    }


}

//game loop

function loop () {
    draw();
    if (gameRunning) {
        requestAnimationFrame(loop);

    }
}

//Generate trash on the start

for (let i = 0; i < 8; i ++){
    spawnTrash();

}

scoreEl.textContent = "0 / " + targetScore;
timerEl.textContent = "0.0 s";
loop();







}

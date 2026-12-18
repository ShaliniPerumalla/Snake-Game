const canvas = document.getElementById("game-board");
const ctx = canvas.getContext("2d");

const box = 20;
const foodSize = 32;

let snake;
let dx;
let dy;
let food;
let score = 0;
let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
let gameOver = false;
let gameInterval;
let isPaused = false;
const themeLevelColors = {
  // { head: "#00F0FF", body : "#00A8B5"},
  // { head: "#FF80AB", body: "#FF2A85" }, 
  // { head: "#FFF176", body: "#FFC107" }, 
  // { head: "#CE93D8", body: "#9C27B0" },    
  // { head: "#A5D6A7", body: "#2E7D32" }  
   neon: [
        { head: "#00F0FF", body: "#00A8B5" },
        { head: "#FF80AB", body: "#FF2A85" },
        { head: "#FFF176", body: "#FFC107" },
        { head: "#CE93D8", body: "#9C27B0" },
        { head: "#A5D6A7", body: "#2E7D32" }
    ],

    nature: [
        { head: "#7CFC91", body: "#299D55" },
        { head: "#FFD166", body: "#C99A25" },
        { head: "#B5E48C", body: "#76A34A" },
        { head: "#80CBC4", body: "#388E83" },
        { head: "#F4A261", body: "#C76D32" }
    ],
    purple: [
        { head: "#D9A0FF", body: "#9955CC" },
        { head: "#FF80D5", body: "#CC3399" },
        { head: "#FFE082", body: "#C99B30" },
        { head: "#B39DDB", body: "#7052A3" },
        { head: "#F48FB1", body: "#C2185B" }
    ],

    classic: [
        { head: "#D4E8C2", body: "#A8C68F" },
        { head: "#E2EDC8", body: "#B5CC91" },
        { head: "#C5DDB0", body: "#8FAF78" },
        { head: "#DCE8B8", body: "#A5B879" },
        { head: "#BFD8A8", body: "#829F68" }
        ]
};
function getCurrentSnakeColors(){
  const theme = document.body.dataset.theme || "neon";
  const level = Math.floor(score / 50);
  const colors = themeLevelColors[theme] || themeLevelColors.neon;
  return colors[Math.min(level, colors.length - 1)];
  // return levelColors[
  //   Math.min(level, Colors.length - 1)
  // ];
}
const foodImages =[
    "images/fruit1.png",
    "images/fruit2.png",
    "images/fruit3.png",
    "images/fruit4.png",
    "images/fruit5.png",
    "images/fruit6.png",
    "images/fruit7.png",
    "images/fruit8.png",
    "images/fruit9.png",
    "images/fruit10.png",
    "images/fruit11.png",
    "images/fruit12.png"
];
let currentFoodIndex = 0;
const loadedFoodImages = foodImages.map(path => {
  const img =new Image();
  img.src =path;
  return img;
});

const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("high-score");
const startButton = document.getElementById("start-btn");
const pauseButton = document.getElementById("pause-btn");

highScoreElement.textContent = highScore;

function generateFood() {
  food = {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box
  };

  if (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
    generateFood();
  }
}

function drawRoundedRect(x, y, width, height, radius){
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}
function drawSnake() {
  const colors = getCurrentSnakeColors()
  snake.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? colors.head : colors.body;
    ctx.shadowColor = index === 0 ? colors.head :colors.body;
    ctx.shadowBlur =index === 0 ? 14 :8 ;
    drawRoundedRect(
      segment.x+1,
      segment.y+1,
      box-2,
      box-2,
      7
    );
  });
  ctx.shadowBlur =0;
  drawSnakeEyes();
}

function drawSnakeEyes(){
  const head= snake[0];
  let eye1,eye2;
  let pupil1,pupil2;
  if(dx>0){
     eye1 = { x: head.x + 14, y: head.y + 5 };
        eye2 = { x: head.x + 14, y: head.y + 15 };

        pupil1 = { x: eye1.x + 1, y: eye1.y };
        pupil2 = { x: eye2.x + 1, y: eye2.y };
  }
  else if(dx<0){
     eye1 = { x: head.x + 6, y: head.y + 5 };
        eye2 = { x: head.x + 6, y: head.y + 15 };

        pupil1 = { x: eye1.x - 1, y: eye1.y };
        pupil2 = { x: eye2.x - 1, y: eye2.y };
  }
  else if(dy<0){
     eye1 = { x: head.x + 5, y: head.y + 6 };
        eye2 = { x: head.x + 15, y: head.y + 6 };

        pupil1 = { x: eye1.x, y: eye1.y - 1 };
        pupil2 = { x: eye2.x, y: eye2.y - 1 };
    }

    // Moving down
  else {
      eye1 = { x: head.x + 5, y: head.y + 14 };
      eye2 = { x: head.x + 15, y: head.y + 14 };
      pupil1 = { x: eye1.x, y: eye1.y + 1 };
      pupil2 = { x: eye2.x, y: eye2.y + 1 };
    }
  ctx.fillStyle="white";
  [eye1, eye2].forEach(eye => {
        ctx.beginPath();
        ctx.arc(eye.x, eye.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.fillStyle = "black";
    [pupil1, pupil2].forEach(pupil => {
        ctx.beginPath();
        ctx.arc(pupil.x, pupil.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawFood() {
    const currentImage = loadedFoodImages[currentFoodIndex];

    if (currentImage.complete && currentImage.naturalWidth > 0) {
        ctx.drawImage(currentImage, food.x, food.y, foodSize, foodSize);
    }
}

function updateScore() {
  score += 10;
  scoreElement.textContent = score;

  if (score > highScore) {
    highScore = score;
    highScoreElement.textContent = highScore;
    localStorage.setItem("snakeHighScore", highScore);
  }
}

function isCollision(head) {
  // Check wall collision
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    return true;
  }

  // Check collision with snake's body
  return snake.some(segment =>
    segment.x === head.x && segment.y === head.y
  );
}

function moveSnake() {
  const head = {
    x: snake[0].x + dx,
    y: snake[0].y + dy
  };

  if (isCollision(head)) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    updateScore();
    currentFoodIndex = (currentFoodIndex + 1) % loadedFoodImages.length;
    generateFood();
  } else {
    snake.pop();
  }
}

function togglePause() {
    if (gameOver || !gameInterval && !isPaused) return;

    if (isPaused) {
        // Resume the game
        isPaused = false;
        gameInterval = setInterval(gameLoop, 150);
        pauseButton.textContent = "Pause";
    } else {
        // Pause the game
        isPaused = true;
        clearInterval(gameInterval);
        gameInterval = null;
        pauseButton.textContent = "Resume";
    }
}
function gameLoop() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  moveSnake();

  if (gameOver) return;

  drawSnake();
  drawFood();
}

function startGame() {
  clearInterval(gameInterval);

  snake = [
    { x: 200, y: 200 },
    { x: 180, y: 200 },
    { x: 160, y: 200 }
  ];

  dx = box;
  dy = 0;
  score = 0;
  gameOver = false;

  scoreElement.textContent = score;
  isPaused = false;
  pauseButton.textContent = "Pause";

  generateFood();

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawSnake();
  drawFood();

  gameInterval = setInterval(gameLoop, 150);
}


function endGame() {
  gameOver = true;
  clearInterval(gameInterval);

  ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  ctx.font = "30px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER!", canvas.width / 2, canvas.height / 2);
}
document.addEventListener("keydown", function(event) {

  const key = event.key.toLowerCase();

  if (["arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
    event.preventDefault();
  }
  if(key ===" "){
    event.preventDefault();
    togglePause();
    return;
  }

    if (gameOver || isPaused || !gameInterval) return;

  if ((key === "arrowup" || key === "w") && dy === 0) {
    dx = 0;
    dy = -box;
  } else if ((key === "arrowdown" || key === "s") && dy === 0) {
    dx = 0;
    dy = box;
  } else if ((key === "arrowleft" || key === "a") && dx === 0) {
    dx = -box;
    dy = 0;
  } else if ((key === "arrowright" || key === "d") && dx === 0) {
    dx = box;
    dy = 0;
  }
});

startButton.addEventListener("click", startGame);
pauseButton.addEventListener("click", togglePause);

const themeButtons = document.querySelectorAll(".theme-btn");

themeButtons.forEach(button => {
    button.addEventListener("click", function () {
        const selectedTheme = this.dataset.theme;

        document.body.dataset.theme = selectedTheme;

        themeButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        if (snake && snake.length > 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawSnake();
            drawFood();

            if (gameOver) {
                endGame();
            }
        }
    });
});



// // Get the canvas element
// const canvas = document.getElementById("game-board");

// // Get the drawing context
// const ctx = canvas.getContext("2d");

// // Snake size
// const box = 20;
// // Score variables
// let score = 0;

// // Load saved high score
// let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
// // Create the snake
// let snake = [
//     { x: 200, y: 200 },
//     { x: 180, y: 200 },
//     { x: 160, y: 200 }
// ];

// // Create food

// let food={
//     x:100,
//     y:100
// };

// //Intial movement direction
// let dx= 20;
// let dy=0;
// let gameOver =false;
// let gameInterval;
// // Get score elements
// const scoreElement = document.getElementById("score");
// const highScoreElement = document.getElementById("high-score");
// const restartbutton = document.getElementById("restart-btn");
// // Display high score
// highScoreElement.textContent = highScore;


// function generateFood(){
//     do {
//         food = {
//         x:Math.floor(Math.random() * 20) * box,
//         y:Math.floor(Math.random() * 20) * box
//         };
//     }
//     while(
//         snake.some(segment =>
//             segment.x === food.x &&
//             segment.y === food.y
//         )
//     );
// }

// function updateScore() {
//     score += 10;
//     scoreElement.textContent = score;
//     if (score > highScore) {
//         highScore = score;
//         highScoreElement.textContent = highScore;
//         localStorage.setItem("snakeHighScore", highScore);
//     }
// }

// function drawFood(){
//     ctx.fillStyle = "red";
//     ctx.fillRect(
//         food.x,
//         food.y,
//         box,
//         box
//     );
// }

// // Draw the snake
// function drawSnake() {

//     snake.forEach((segment, index) => {
//             ctx.fillStyle = index === 0
//             ? "#00ff88"
//             : "#00aa66";
        

//         ctx.fillRect(
//             segment.x,
//             segment.y,
//             box,
//             box
//         );

//     });

// }

// function isCollision(head){
//     //Check wall collision
//     if(
//         head.x<0 ||
//         head.x>= canvas.wodth ||
//         head.y<0 ||
//         head.y>= canvas.height
//     ){
//         return true;
//     }
    
//     // check collision with snake body
//     return snake.some(segment =>
//         segment.x === head.x && segment.y === head.y
//     );
// }

// function moveSnake(){

//     // Calculate new head pposition
//     const head={
//         x: snake[0].x+dx,
//         y: snake[0].y+dy
//     };

//     if(isCollision(haed)){
//         endgame();
//         return;
//     }
//     // Add new head
//     snake.unshift(head);
//     if (
//         head.x === food.x &&
//         head.y === food.y
//     )
//     {
//         updateScore();
//         generateFood();
//     }
//     else{
//     snake.pop();
//     }
// }

// function endGame() {
//   gameOver = true;
//   clearInterval(gameInterval);

//   ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
//   ctx.fillRect(0, 0, canvas.width, canvas.height);

//   ctx.fillStyle = "white";
//   ctx.font = "30px Arial";
//   ctx.textAlign = "center";
//   ctx.fillText("GAME OVER!", canvas.width / 2, canvas.height / 2);
// }

// document.addEventListener("keydown", function(event) {

//     if (gameOver) return;
//     const key = event.key.toLowerCase();
//     if (["arrowup","arrowdown","arrowleft","arrowright"].includes(key)){
//         event.preventDefault();
//     }
//     // Move Up
//     if ((event.key === "ArrowUp" || event.key === "w") && dy===0) {
//             dx = 0;
//             dy = -20;
//     }

//    // Move Down
//    else if((event.key === "ArrowDown" || event.key === "s") && dy===0) {
//             dx = 0;
//             dy = 20;
//     }
//     else if((event.key === "ArrowLeft" || event.key === "a") && dx===0) {
//             dx = -20;
//             dy = 0;
//     }
//     else if((event.key === "ArrowRight" || event.key === "d") && dx===0) {
//             dx = 20;
//             dy = 0;
//     }


// });

// function gameloop(){

//     if(gameOver) return;
//     ctx.fillRect (0, 0, canvas.width, canvas.height);

//     //Move snake
//     moveSnake();

//     if (gameOver) return;
//     // Draw snake
//     drawSnake();

//     // Draw food
//     drawFood();

// }

// function startGame() {
//   clearInterval(gameInterval);

//   snake = [
//     { x: 200, y: 200 },
//     { x: 180, y: 200 },
//     { x: 160, y: 200 }
//   ];

//   dx = box;
//   dy = 0;
//   score = 0;
//   gameOver = false;

//   scoreElement.textContent = score;

//   generateFood();

//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   drawSnake();
//   drawFood();

//   gameInterval = setInterval(gameLoop, 150);
// }
// restartButton.addEventListener("click", startGame);
// startGame();



const canvas = document.getElementById("game-board");
const ctx = canvas.getContext("2d");

const box = 20;

let snake;
let dx;
let dy;
let food;
let score = 0;
let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
let gameOver = false;
let gameInterval;
let isPaused = false;

const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("high-score");
const restartButton = document.getElementById("restart-btn");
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

function drawSnake() {
  snake.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? "#99FBFF" : "#00A8B5";
    ctx.shadowColor = index === 0 ? "#00F0FF" :"00D8E6";
    ctx.shadowblur =index === 0 ? 14 :8 ;
    ctx.fillRect(segment.x, segment.y, box, box);
  });
}

function drawFood() {
  ctx.fillStyle = "#ff2a85";
  ctx.shadowColor = "#FF2A85";
  ctx.shadowBlur = 14;
  ctx.fillRect(food.x, food.y, box, box);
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
  if (gameOver) return;

  const key = event.key.toLowerCase();

  if (["arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
    event.preventDefault();
  }
  if(key ===" "){
    event.preventDefault();
    togglePause();
    return;
  }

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
restartButton.addEventListener("click", startGame);
pauseButton.addEventListener("click", togglePause);


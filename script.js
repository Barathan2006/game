 const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const scoreDisplay = document.getElementById('score');

let isJumping = false;
let gameOver = false;
let gameLoop = null;
let scoreLoop = null;
let obstacleLeft = 600;
let score = 0;

document.addEventListener('keydown', function (e) {
  if (e.code === 'Space' && !isJumping && !gameOver) {
    player.classList.add('jump');
    isJumping = true;
    setTimeout(() => {
      player.classList.remove('jump');
      isJumping = false;
    }, 600);
  }
});

function startGame() {
  obstacleLeft = 600;
  gameOver = false;
  score = 0;
  obstacle.style.left = obstacleLeft + 'px';
  status.textContent = "Press Space to Jump";
  scoreDisplay.textContent = "Score: 0";
  restartBtn.style.display = 'none';

  if (gameLoop) clearInterval(gameLoop);
  if (scoreLoop) clearInterval(scoreLoop);

  // Score increases every 100ms
  scoreLoop = setInterval(() => {
    if (!gameOver) {
      score++;
      scoreDisplay.textContent = `Score: ${score}`;
    }
  }, 100);

  gameLoop = setInterval(() => {
    if (gameOver) {
      clearInterval(gameLoop);
      clearInterval(scoreLoop);
      return;
    }

    obstacleLeft -= 5;
    if (obstacleLeft < -30) obstacleLeft = 600;

    obstacle.style.left = obstacleLeft + 'px';

    const playerBottom = parseInt(window.getComputedStyle(player).getPropertyValue('bottom'));

    if (obstacleLeft < 90 && obstacleLeft > 50 && playerBottom < 50) {
      status.textContent = "💥 Game Over!";
      gameOver = true;
      restartBtn.style.display = 'inline-block';
    }
  }, 20);
}

function restartGame() {
  clearInterval(gameLoop);
  clearInterval(scoreLoop);
  startGame();
}

// Start the first time
startGame();

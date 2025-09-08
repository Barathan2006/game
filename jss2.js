const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

let isJumping = false;
let gameOver = false;
let gameLoop;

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
  let obstacleLeft = 600;
  gameOver = false;
  restartBtn.style.display = 'none';
  obstacle.style.left = obstacleLeft + 'px';
  status.textContent = "Press Space to Jump";

  gameLoop = setInterval(() => {
    if (gameOver) {
      clearInterval(gameLoop);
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
  startGame();
}

startGame();

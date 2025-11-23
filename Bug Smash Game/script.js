// ==== Variables and Setup ====
let ladybug = document.getElementById('ladybug');
let scoreDisplay = document.getElementById('score-display');

let score = 0;
let speed = 1000;
let minSpeed = 150;
let speedStep = 100;
let intervalId;

// ==== Movement Function ====
function moveLadybug() {
  const containerSize = 400;
  const bugSize = 50;

  const maxTop = containerSize - bugSize;
  const maxLeft = containerSize - bugSize;

  ladybug.style.top = Math.random() * maxTop + 'px';
  ladybug.style.left = Math.random() * maxLeft + 'px';
}

// ==== Interval Restart ====
function startMoving() {
  clearInterval(intervalId);
  intervalId = setInterval(moveLadybug, speed);
}

// ==== Click Logic ====
function handleLadybugClick() {
  score++;
  scoreDisplay.innerText = 'Score: ' + score;

  moveLadybug();

  if (speed > minSpeed) {
    speed = Math.max(minSpeed, speed - speedStep);
    startMoving();
  }
}

ladybug.addEventListener('click', handleLadybugClick);

// ==== Reset Buttons ====
document.getElementById('reset-score-button').addEventListener('click', function () {
  score = 0;
  scoreDisplay.innerText = 'Score: 0';
});

document.getElementById('reset-speed-button').addEventListener('click', function () {
  speed = 1000;
  startMoving();
});

// ==== Initial Start ====
moveLadybug();
startMoving();

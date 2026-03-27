// ======================
// Завдання 1
// ======================
const output1 = document.querySelector(".task1-output");

let count1 = 0;

const interval1 = setInterval(() => {
  count1++;
  output1.textContent = `Повідомлення ${count1}`;

  if (count1 === 5) {
    clearInterval(interval1);
    output1.textContent += " — Інтервал зупинено";
  }
}, 1000);

// ======================
// Завдання 2
// ======================
const box = document.querySelector(".box");

let position = 0;
let size = 50;

const interval2 = setInterval(() => {
  position += 10;
  size += 2;

  box.style.left = `${position}px`;
  box.style.width = `${size}px`;
  box.style.height = `${size}px`;

  if (position >= 300) {
    clearInterval(interval2);
  }
}, 200);

// ======================
// Завдання 3
// ======================
const gameBtn = document.querySelector(".game-btn");
const scoreRef = document.querySelector(".score");
const timeRef = document.querySelector(".time");

let score = 0;
let time = 10;

gameBtn.addEventListener("click", () => {
  if (time > 0) {
    score++;
    scoreRef.textContent = score;
  }
});

const interval3 = setInterval(() => {
  time--;
  timeRef.textContent = time;

  if (time === 0) {
    clearInterval(interval3);
    gameBtn.disabled = true;
    gameBtn.textContent = `Гра завершена! Очки: ${score}`;
  }
}, 1000);

// ======================
// Завдання 4
// ======================
const secondsInput = document.querySelector(".seconds-input");
const startTimerBtn = document.querySelector(".start-timer");
const output4 = document.querySelector(".task4-output");

startTimerBtn.addEventListener("click", () => {
  const seconds = Number(secondsInput.value);

  if (!seconds || seconds <= 0) {
    output4.textContent = "Введіть правильне число!";
    return;
  }

  output4.textContent = `Очікуйте ${seconds} сек...`;

  setTimeout(() => {
    output4.textContent = `Минуло ${seconds} секунд!`;
  }, seconds * 1000);
});
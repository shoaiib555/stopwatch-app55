//----- Update time ------//
function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString("en-US");
  document.getElementById("clock").innerText = timeString;
}
updateClock();
setInterval(updateClock, 1000);

//----  update stop watch counter ----//

const startBtn = document.querySelector(".start-btn");
const countDown = document.querySelector(".countDown");
const resetBtn = document.querySelector(".reset-btn");
const stopBtn = document.querySelector(".stop-btn");
const getTimeBtn = document.querySelector(".gettime-btn");
const getValue = document.querySelector(".getValue");
const clearBtn = document.querySelector(".clear-btn");

let count = 0;
let timerId = null;

function formatTime(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

// start button //
startBtn.addEventListener("click", () => {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    count++;
    countDown.innerText = formatTime(count);
  }, 1000);
});

// reset button //

resetBtn.addEventListener("click", () => {
  clearInterval(timerId);
  count = 0;
  countDown.innerText = formatTime(count);
  timerId = null;
});

//  Stop button //
stopBtn.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
});

// get time button //
getTimeBtn.addEventListener("click", () => {
  clearInterval(timerId);
  getValue.innerText = countDown.innerText;
});

// clear Time button //
clearBtn.addEventListener("click", () => {
  clearInterval(timerId);
  count = 0;
  countDown.innerText = formatTime(count);
  getValue.innerText = countDown.innerText;
  timerId = null;
});

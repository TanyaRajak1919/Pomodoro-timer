let minutes = 25;
let seconds = 0;

let timerDisplay = document.getElementById("timer");

let startBtn = document.getElementById("start");
let pauseBtn = document.getElementById("pause");
let resetBtn = document.getElementById("reset");

let interval;

function updateTimer() {

timerDisplay.innerText =
minutes.toString().padStart(2, "0")
+
":"
+
seconds.toString().padStart(2, "0");

}

startBtn.addEventListener("click", function () {

if (interval) return;

interval = setInterval(function () {

if (minutes === 0 && seconds === 0) {
clearInterval(interval);
return;
}

if (seconds === 0) {
minutes--;
seconds = 59;
}
else {
seconds--;
}

updateTimer();

}, 1000);

});

pauseBtn.addEventListener("click", function () {

clearInterval(interval);
interval = null;

});

resetBtn.addEventListener("click", function () {

clearInterval(interval);

minutes = 25;
seconds = 0;

interval = null;

updateTimer();

});

updateTimer();
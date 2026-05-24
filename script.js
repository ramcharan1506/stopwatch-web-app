let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

// Select Elements
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapList = document.getElementById("lapList");

// Format Time
function formatTime(value){
    return value < 10 ? "0" + value : value;
}

// Update Display
function updateDisplay(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    display.innerText =
        `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}

// Start Stopwatch
startBtn.addEventListener("click", () => {

    if(timer !== null){
        clearInterval(timer);
    }

    timer = setInterval(updateDisplay, 1000);

});

// Pause Stopwatch
pauseBtn.addEventListener("click", () => {

    clearInterval(timer);

});

// Reset Stopwatch
resetBtn.addEventListener("click", () => {

    clearInterval(timer);

    seconds = 0;
    minutes = 0;
    hours = 0;

    display.innerText = "00:00:00";

    lapList.innerHTML = "";

});

// Lap Function
lapBtn.addEventListener("click", () => {

    let lapTime = display.innerText;

    let li = document.createElement("li");

    li.innerText = lapTime;

    lapList.appendChild(li);

});
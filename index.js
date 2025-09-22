let timerInterval;
let timeRemaining = 0;

function setTimer(minutes) {
    clearInterval(timerInterval);

    let totalSeconds = minutes * 60; 
    timeRemaining = totalSeconds - 1; 
    updateDisplay();

    timerInterval = setInterval(() => {
        timeRemaining -= 1; 
        if (timeRemaining < 0) {
            timeRemaining = 0;
            clearInterval(timerInterval);
            alert("Time's up!");
        }
        updateDisplay();
    }, 1000); 
}

function updateDisplay() {
    let minutes = Math.floor(timeRemaining / 60);
    let seconds = timeRemaining % 60;
    
    seconds = seconds < 10 ? "0" + seconds : seconds;
    document.getElementById("timer").textContent = `${minutes}:${seconds}`;
}
document.getElementById("btn10").addEventListener("click", () => setTimer(10));
document.getElementById("btn20").addEventListener("click", () => setTimer(20));
document.getElementById("btn30").addEventListener("click", () => setTimer(30));

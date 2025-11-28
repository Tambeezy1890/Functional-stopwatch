let startTime = 0;
let elapsedTime = 0;
let timeInterval = null;
let isRunning = false;

let laps = [];
let lastLapTime = 0;

const stopwatch = document.getElementById('stopwatch');
const lapContainer = document.getElementById('laps');
const startBtn = document.getElementById('startBtn');
const lapBtn = document.getElementById('lapBtn');

function start(){
    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        timeInterval = setInterval(()=>{
          elapsedTime = Date.now() - startTime;
          updateClock();
    },10);
    isRunning = true;
    startBtn.textContent = "Stop";
    lapBtn.disabled = false;
    lapBtn.textContent = "Lap";
    lapBtn.classList.remove('resetBtn');

    }else{
        clearInterval(timeInterval);
        isRunning = false;
        startBtn.textContent = "Start";
        lapBtn.textContent = "Reset";
        lapBtn.classList.add('resetBtn');
    }

}
function lap(){
    if(!isRunning){
        reset();
        return;
    }
    const lapTime = elapsedTime - lastLapTime;
    lastLapTime = elapsedTime;
    laps.push(lapTime);
    renderLaps();
}
function updateClock(){
      const h = Math.floor(elapsedTime / (1000 * 60 * 60));
    const m = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((elapsedTime % (1000 * 60)) / 1000);
    const ms = elapsedTime % 1000;

    stopwatch.textContent = `${h.toString().padStart(2,"0")}:${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}.${ms.toString().padStart(3,"0")}`;
}

function renderLaps(){
    lapContainer.innerHTML = "";
    let fastest = Math.min(...laps);
    let slowest = Math.max(...laps);
    laps.forEach((lap,index)=>{
        const li = document.createElement('li');
        let split = formatTime(lap);
        li.innerHTML = `<span>Lap ${index + 1}</span>`+
                        `<span>${split}</span>`; 
        lapContainer.appendChild(li);
        if(lap == fastest && laps.length > 1)li.classList.add('fastest');
        if(lap == slowest && laps.length > 1)li.classList.add('slowest');
    }); 

    lapContainer.scrollTop = lapContainer.scrollHeight;
}

function formatTime(ms){
    const m = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((ms % (1000 * 60)) / 1000);
    const mm = ms % 1000;

    return `${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}.${mm.toString().padStart(3,"0")}`;

}
function reset(){
    clearInterval(timeInterval);
    elapsedTime = 0;
    startTime = 0;
    isRunning = false;
    stopwatch.textContent = "00:00:00.000";
    lapContainer.innerHTML = "";
    laps = [];
    startBtn.textContent = "Start";
    lapBtn.textContent = "Lap";
    lapBtn.disabled = true;
    lapBtn.classList.remove('resetBtn');
    lastLapTime = 0;
}
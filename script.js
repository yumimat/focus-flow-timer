// --- 1. DATA & STATE ---
let timeLeft = 1500; 
let timerInterval = null;
let sessionCount = localStorage.getItem('sessions') || 0;

// Audio Objects
const sounds = {
  rain : new Audio('asset/mixkit-light-rain-loop-2393.wav'),
  whiteNoise : new Audio('asset/dragon-studio-soothing-white-noise-323619.mp3'),
  nature : new Audio('asset/chribonn-nature-216798.mp3')
}
const alarmSound = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');

// DOM Elements
const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const resetBtn = document.getElementById('reset');
const pauseBtn = document.getElementById('pause')
const volumeControl = document.getElementById('volume');
const sessionDisplay = document.getElementById('session-count');

// --- 2. FUNCTIONS ---
sessionDisplay.textContent = sessionCount;

let currentSound = sounds.rain;
const soundDropdown = document.getElementById('sounds')

const updateDisplay = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    display.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

const stopTimer = () => {
    clearInterval(timerInterval);
    timerInterval = null;
    currentSound.pause();

    // 2. New Logic: If the timer finished (timeLeft is 0), update stats!
    if (timeLeft === 0) {
        sessionCount++;
        sessionDisplay.textContent = sessionCount;
        localStorage.setItem('sessions', sessionCount); // Save to memory!
    }
};

// --- 3. EVENT LISTENERS ---

// Volume Control (Financial Freedom tip: Users love customization!)
volumeControl.addEventListener('input', (e) => {
    currentSound.volume = e.target.value;
});

startBtn.addEventListener('click', () => {
    if (timerInterval) return; // Don't start if already running

    currentSound.loop = true;
    currentSound.play();

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            stopTimer();
            alarmSound.play();
            alert("Break time! You earned it.");
        }
    }, 1000);
});

resetBtn.addEventListener('click', () => {
    stopTimer();
    timeLeft = 1500;
    updateDisplay();
    currentSound.currentTime = 0; 
});

// --- The Pause Logic ---
pauseBtn.addEventListener('click', () => {
    clearInterval(timerInterval); // Stops the countdown
    timerInterval = null;         // Resets the variable so "Start" can work again
    currentSound.pause();           // Optional: Pause music when they pause work
});

soundDropdown.addEventListener('change', (e) => {
  currentSound.pause()
  currentSound.currentTime = 0;
// 2. Change currentSound to the one the user just picked
// e.target.value will be "rain", "whiteNoise", or "nature"
  currentSound = sounds[e.target.value];
// Apply the current volume setting to the new sound
  currentSound.volume = volumeControl.value;
// 3. If the timer is already running, start the new sound right away
  if(timerInterval) {
    currentSound.loop = true;
    currentSound.play()
  }
 // Remove all possible modes first
    document.body.classList.remove('rain-mode', 'nature-mode', 'whiteNoise-mode');
    
    // Add the one that matches the dropdown value
    // This assumes your <option value="..."> matches the CSS class names
    document.body.classList.add(`${e.target.value}-mode`);

})
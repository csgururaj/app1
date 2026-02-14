const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const area = document.getElementById("buttonArea");
const effectsLayer = document.getElementById("effectsLayer");

function placeNoButton() {
  const areaRect = area.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = Math.max(0, areaRect.width - btnRect.width);
  const maxY = Math.max(0, areaRect.height - btnRect.height);

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

function moveIfCursorNear(event) {
  const cursorX = event.clientX;
  const cursorY = event.clientY;
  const rect = noBtn.getBoundingClientRect();

  const nearestX = Math.max(rect.left, Math.min(cursorX, rect.right));
  const nearestY = Math.max(rect.top, Math.min(cursorY, rect.bottom));

  const distance = Math.hypot(cursorX - nearestX, cursorY - nearestY);

  if (distance < 90) {
    placeNoButton();
  }
}

function playSuccessSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const now = audioContext.currentTime;
  const notes = [523.25, 659.25, 783.99];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = now + index * 0.08;

    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.17);
  });
}

function launchParticles(x, y) {
  const colors = ["#0f9d58", "#38bdf8", "#f59e0b", "#ef4444", "#8b5cf6"];

  for (let i = 0; i < 24; i += 1) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 24;
    const distance = 45 + Math.random() * 70;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    particle.className = "particle";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.backgroundColor = colors[i % colors.length];
    particle.style.setProperty("--dx", `${dx}px`);
    particle.style.setProperty("--dy", `${dy}px`);

    particle.addEventListener("animationend", () => {
      particle.remove();
    });

    effectsLayer.appendChild(particle);
  }
}

function triggerCelebrate(event) {
  const sourceRect = yesBtn.getBoundingClientRect();
  const clickX = event.clientX || sourceRect.left + sourceRect.width / 2;
  const clickY = event.clientY || sourceRect.top + sourceRect.height / 2;

  message.textContent = "Good boy";
  message.classList.remove("pop");
  yesBtn.classList.remove("celebrate");

  // Restart CSS animations on repeat clicks.
  void message.offsetWidth;
  void yesBtn.offsetWidth;

  message.classList.add("pop");
  yesBtn.classList.add("celebrate");
  launchParticles(clickX, clickY);
  playSuccessSound();
}

yesBtn.addEventListener("click", triggerCelebrate);

area.addEventListener("mousemove", moveIfCursorNear);
window.addEventListener("resize", placeNoButton);

placeNoButton();

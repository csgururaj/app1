const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const area = document.getElementById("buttonArea");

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

yesBtn.addEventListener("click", () => {
  message.textContent = "Good boy";
});

area.addEventListener("mousemove", moveIfCursorNear);
window.addEventListener("resize", placeNoButton);

placeNoButton();

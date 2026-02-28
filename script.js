// Mouse Events
const hoverBtn = document.getElementById("hoverBtn");
const mouseMessage = document.getElementById("mouseMessage");

hoverBtn.addEventListener("mouseenter", () => {
  mouseMessage.textContent = "Mouse is hovering!";
});

hoverBtn.addEventListener("mouseleave", () => {
  mouseMessage.textContent = "Mouse left the button.";
});

// Keyboard Events
const keyInput = document.getElementById("keyInput");
const lastKey = document.getElementById("lastKey");

keyInput.addEventListener("keydown", (event) => {
  lastKey.textContent = event.key;
});
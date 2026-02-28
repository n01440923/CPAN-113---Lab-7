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

// Form Events
const myForm = document.getElementById("myForm");
const formMessage = document.getElementById("formMessage");
const nameInput = document.getElementById("nameInput");

myForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = `Form submitted successfully. Hello, ${nameInput.value}!`;
  myForm.reset();
});

// Focus and Blur Events
const focusInput = document.getElementById("focusInput");
const focusMessage = document.getElementById("focusMessage");

focusInput.addEventListener("focus", () => {
  focusMessage.textContent = "Input is focused.";
});

focusInput.addEventListener("blur", () => {
  focusMessage.textContent = "Input lost focus.";
});

// Event Delegation
const buttonContainer = document.getElementById("buttonContainer");
const delegationMessage = document.getElementById("delegationMessage");

buttonContainer.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    delegationMessage.textContent = `You clicked ${event.target.textContent}`;
  }
});
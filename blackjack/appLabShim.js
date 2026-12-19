// Tiny stand-in for the Code.org App Lab functions used by game.js
// (setScreen, onEvent, setText, setProperty, showElement, hideElement, randomNumber)
// so the original-style code runs in a normal browser.
function setScreen(id) {
  var screens = document.querySelectorAll(".screen");
  for (var i = 0; i < screens.length; i++) {
    screens[i].classList.toggle("active", screens[i].id === id);
  }
}
function onEvent(id, type, callback) {
  document.getElementById(id).addEventListener(type, callback);
}
function setText(id, text) {
  document.getElementById(id).textContent = text;
}
function setProperty(id, property, value) {
  if (property === "image") {
    document.getElementById(id).src = "images/" + value;
  }
  if (property === "disabled") {
    document.getElementById(id).disabled = value;
  }
}
function showElement(id) {
  document.getElementById(id).style.display = "";
}
function hideElement(id) {
  document.getElementById(id).style.display = "none";
}
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

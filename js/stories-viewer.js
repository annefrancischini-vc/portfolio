// Story viewer: opens a story, moves between screens and closes it.
// The content lives in stories-content.js.

const viewer = document.getElementById("story");
const box = viewer.querySelector(".story-box");
const bars = document.getElementById("story-bars");
const frame = document.getElementById("story-frame");

let screens = [];
let current = 0;

// Draw the current screen and the progress bars
function show() {
  const screen = screens[current];
  box.classList.toggle("white", Boolean(screen.white));
  bars.innerHTML = screens.map((_, i) => `<span class="${i <= current ? "on" : ""}"></span>`).join("");

  const title = document.createElement("h2");
  title.textContent = screen.title;
  const text = document.createElement("p");
  text.textContent = screen.text;
  frame.replaceChildren(title, text);
}

function openStory(name) {
  screens = STORIES[name];
  if (!screens) return;
  current = 0;
  viewer.hidden = false;
  show();
}

function closeStory() {
  viewer.hidden = true;
}

function next() {
  if (current < screens.length - 1) {
    current++;
    show();
  } else {
    closeStory();
  }
}

function previous() {
  if

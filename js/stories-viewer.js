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
  if (current > 0) {
    current--;
    show();
  }
}

// Open a story when its circle is clicked
document.querySelectorAll("[data-story]").forEach((button) => {
  button.addEventListener("click", () => openStory(button.dataset.story));
});

// Tap right = next, tap left = previous, x = close
document.getElementById("story-next").addEventListener("click", next);
document.getElementById("story-prev").addEventListener("click", previous);
document.getElementById("story-close").addEventListener("click", closeStory);

// Click on the dark background closes the story
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) closeStory();
});

// Keyboard: arrows move, Esc closes
document.addEventListener("keydown", (event) => {
  if (viewer.hidden) return;
  if (event.key === "ArrowRight") next();
  if (event.key === "ArrowLeft") previous();
  if (event.key === "Escape") closeStory();
});

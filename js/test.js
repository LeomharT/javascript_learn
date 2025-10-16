/** @type {HTMLDialogElement} */
const root = document.querySelector(".root");
/** @type {HTMLDialogElement} */
const selection = document.querySelector(".selection");

const down = {
  x: 0,
  y: 0,
};

const colors = [];

/**
 * @param {PointerEvent} e
 * @param {{x:number; y:number}} down
 */
function onPointerMove(e) {
  if (!selection) return;

  selection.style.opacity = "1";

  const size = {
    width: e.clientX - down.x,
    height: e.clientY - down.y,
  };

  selection.style.top = `${down.y}px`;
  selection.style.left = `${down.x}px`;

  if (size.width < 0) {
    selection.style.left = `${e.clientX}px`;
  }
  if (size.height < 0) {
    selection.style.top = `${e.clientY}px`;
  }

  selection.style.width = `${Math.abs(size.width)}px`;
  selection.style.height = `${Math.abs(size.height)}px`;

  const boxes = document.querySelectorAll(".box");
  const rect = selection.getBoundingClientRect();

  const boundary = {
    x1: rect.left,
    y1: rect.top,
    x2: rect.left + rect.width,
    y2: rect.top + rect.height,
  };

  boxes.forEach((el) => {
    const elRect = el.getBoundingClientRect();

    if (
      boundary.x2 >= elRect.left &&
      boundary.x1 <= elRect.right &&
      boundary.y2 >= elRect.top &&
      boundary.y1 <= elRect.bottom
    ) {
      el.classList.add("selected");
    } else {
      el.classList.remove("selected");
    }
  });
}

/**
 * @param {PointerEvent} e
 */
function onPointerDown(e) {
  root.setPointerCapture(e.pointerId);

  down.x = e.clientX;
  down.y = e.clientY;

  window.addEventListener("pointermove", onPointerMove);
}

function onPointerUp() {
  window.removeEventListener("pointermove", onPointerMove);

  selection.style.width = `0px`;
  selection.style.height = `0px`;
  selection.style.opacity = "0";

  const boxes = document.querySelectorAll(".box");

  boxes.forEach((el) => {
    el.classList.remove("selected");
  });
}

window.addEventListener("pointerdown", onPointerDown);
window.addEventListener("pointerup", onPointerUp);

function randomBox() {
  const count = 50;

  for (let i = 0; i < count; i++) {
    const r = Math.random() * 255;
    const g = Math.random() * 255;
    const b = Math.random() * 255;

    colors[i] = { r, g, b };

    const box = document.createElement("div");
    box.className = "box";
    box.style.position = "absolute";
    box.style.width = `${Math.random() * 50 + 10}px`;
    box.style.height = `${Math.random() * 50 + 10}px`;
    box.style.top = `${(Math.random() * window.innerHeight) / 2}px`;
    box.style.left = `${(Math.random() * window.innerWidth) / 2}px`;
    box.style.background = `rgb(${r},${g},${b})`;

    root.append(box);
  }
}

randomBox();

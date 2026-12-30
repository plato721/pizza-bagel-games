const bar = document.getElementById("bar");
let cells = [], knob, max = 0, pos = 1, dir = 1, frame = null;
function show() {
  knob.style.left = ((pos - 0.5) / max) * 100 + "%";
  knob.textContent = Math.round(pos);
}
export function render(newMax, { lo, hi }) {
  if (newMax !== max) {
    max = newMax;
    bar.innerHTML = "";
    bar.style.gridTemplateColumns = `repeat(${max}, minmax(0, 1fr))`;
    cells = Array.from({ length: max }, (_, i) => {
      const cell = bar.appendChild(document.createElement("i"));
      cell.style.background = `hsl(${(i / (max - 1)) * 280} 90% 45%)`;
      cell.textContent = max === 20 || i === 0 || (i + 1) % (max / 8) === 0 ? i + 1 : "";
      return cell;
    });
    knob = bar.appendChild(document.createElement("b"));
  }
  cells.forEach((c, i) => c.classList.toggle("no", i + 1 < lo || i + 1 > hi));
  show();
}
export function start(getStepTime) {
  pos = 1;
  dir = 1;
  let last = performance.now();
  const move = now => {
    pos += (dir * Math.max(0, Math.min(now - last, 50))) / getStepTime();
    last = now;
    if (pos >= max) { pos = max; dir = -1; }
    if (pos <= 1) { pos = 1; dir = 1; }
    show();
    frame = requestAnimationFrame(move);
  };
  frame = requestAnimationFrame(move);
}
export function stop() {
  cancelAnimationFrame(frame);
  frame = null;
  pos = Math.round(pos);
  if (knob) show();
  return pos;
}
export function reset() { stop(); pos = 1; show(); }
export const isRunning = () => frame !== null;

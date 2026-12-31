const $ = id => document.getElementById(id);
let frame;
const from = world => (world ? 55 : 215);
const put = (x, y) => $("ball").setAttribute("transform", `translate(${x} ${y}) rotate(${x * 4})`);
export function rest(world) {
  cancelAnimationFrame(frame);
  $("kid").setAttribute("transform", `translate(${from(world) - 28} 0)`);
  put(from(world), 135);
}
export function shoot(world, hit) {
  const x = from(world), end = hit ? 347 : 326, t0 = performance.now();
  const step = now => {
    const t = Math.max(0, (now - t0) / 700);
    const u = Math.min(t, 1), v = Math.max(0, Math.min((t - 1) / 0.6, 1));
    if (t < 1) put(x + (end - x) * u, 135 - 61 * u - 300 * u * (1 - u));
    else put(end - (hit ? 0 : 90 * v), 74 + (hit ? 78 : 65) * v * v);
    if (t < 1.6) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}
// Places the clue can appear, clear of the players and the hoop
const SPOTS = [[10, 20], [150, 30], [265, 24], [60, 62], [205, 70], [290, 60], [120, 100], [100, 140], [20, 194], [150, 194], [300, 194]];
let spot;
// Shows the code somewhere new each time, or hides it when there is no code
export function showClue(code) {
  $("clue").style.display = code ? "" : "none";
  if (!code) return;
  const others = SPOTS.filter(s => s !== spot);
  spot = others[Math.floor(Math.random() * others.length)];
  $("clue").textContent = code;
  $("clue").setAttribute("x", spot[0]);
  $("clue").setAttribute("y", spot[1]);
}

const $ = id => document.getElementById(id);
let frame;
const keep = (x, y) => { $("keeper").style.transform = `translate(${x}px, ${y}px)`; };
export function showGoalie(visible) {
  $("keeper").style.display = $("name").style.display = visible ? "" : "none";
}
const from = world => (world ? 55 : 215);
const put = (x, y) => $("ball").setAttribute("transform", `translate(${x} ${y}) rotate(${x * 4})`);
export function rest(world) {
  cancelAnimationFrame(frame);
  keep(0, 0);
  $("kid").setAttribute("transform", `translate(${from(world) - 28} 0)`);
  put(from(world), 155);
}
export function shoot(world, hit) {
  const x = from(world), end = hit ? 360 : 322, t0 = performance.now();
  if (world === 4) setTimeout(() => keep(hit ? 8 : -6, hit ? 4 : -8), 350);
  const step = now => {
    const t = Math.max(0, (now - t0) / 700);
    const u = Math.min(t, 1), v = Math.max(0, Math.min((t - 1) / 0.6, 1));
    if (t < 1) put(x + (end - x) * u, 155 - 40 * u - 200 * u * (1 - u));
    else put(end - (hit ? 0 : 90 * v), 115 + (hit ? 38 : 40) * v * v);
    if (t < 1.6) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}
export const showClue = visible => { $("clue").style.display = visible ? "" : "none"; };

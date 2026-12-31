function make(top, step = 5) {
  const over = "Hit higher than ";
  const list = [[1, 1, over]];
  for (let v = step; v < top; v += step) list.push([v, 1, over], [v, 2, over]);
  list.push([step * Math.floor((top - 1) / step), 1, "Hit exactly "], [top, 1, "Hit ", 2], [top, 1, "Hit "]);
  return list;
}
export const WORLDS = [
  { max: 20, speed: 1, levels: make(20) },
  { max: 40, speed: 0.4, levels: make(40) },
  { max: 80, speed: 0.175, levels: make(80, 25) },
  { max: 160, speed: 0.05, levels: make(160, 25) },
  { max: 320, speed: 0.022, levels: make(320, 50) },
];
export const START = [0];
WORLDS.forEach(w => START.push(START.at(-1) + w.levels.length));
export const END = START.at(-1);
export const DIFFICULTIES = { Easy: 130, Medium: 85, Hard: 55, Insane: 32 };
export const worldOf = lv => Math.min(4, START.filter(s => lv >= s).length - 1);
export function level(lv) {
  const w = worldOf(lv), { max, levels } = WORLDS[w];
  const [v, n, word, tries] = levels[lv - START[w]];
  const over = word === "Hit higher than ", exact = word === "Hit exactly ";
  const slack = over ? 0 : Math.max(0, max / 40 - 1);
  const extra = n === 2 ? ", two times in a row" : tries ? ". You get two tries" : "";
  return { n, tries, lo: over ? v + 1 : v - slack, hi: exact ? v + slack : max,
    text: word + v + (slack ? ` (within ${slack} counts)` : "") + extra };
}
// Milliseconds the slider takes to move one number
export function stepTime(lv, difficulty, slow) {
  const w = worldOf(lv);
  const progress = (lv - START[w]) / (WORLDS[w].levels.length - 1);
  return DIFFICULTIES[difficulty] * slow * WORLDS[w].speed * (1 - 0.3 * progress);
}

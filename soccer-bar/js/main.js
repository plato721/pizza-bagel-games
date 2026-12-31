import { START, END, DIFFICULTIES, WORLDS, worldOf, level, stepTime } from "./levels.js";
import * as slider from "./slider.js";
import * as court from "./court.js";
import { react } from "./effects.js";
import { loadUnlocked, saveUnlocked } from "./storage.js";
import { newCode, secretCode, setupSecret } from "./secret.js";

const $ = id => document.getElementById(id);
const state = { difficulty: "Easy", lv: 0, streak: 0, miss: 0, slow: 1, unlocked: loadUnlocked(), busy: false };
const worldButtons = [...$("worlds").children];
let wait;

function draw() {
  const world = worldOf(state.lv), current = level(state.lv);
  if (world > state.unlocked) { state.unlocked = world; saveUnlocked(world); }
  slider.render(WORLDS[world].max, current);
  court.showGoalie(world === 4);
  court.showClue(state.slow === 1 && secretCode());
  $("goal").textContent = `World ${world + 1}, level ${state.lv - START[world] + 1}: ${current.text}`;
  worldButtons.forEach((b, i) => {
    b.setAttribute("aria-pressed", i === world);
    b.disabled = i > state.unlocked;
    b.textContent = (b.disabled ? "🔒 " : "") + "World " + (i + 1);
  });
  [...$("diffs").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === state.difficulty));
}
function goTo(world) {
  clearTimeout(wait);
  slider.stop();
  Object.assign(state, { lv: START[world], streak: 0, miss: 0, busy: false });
  $("game").hidden = false;
  $("win").hidden = true;
  $("go").textContent = "Start";
  $("msg").textContent = `${state.difficulty} it is. Press Start.`;
  draw();
  slider.reset();
  court.rest(world);
}
function run() {
  state.busy = false;
  court.rest(worldOf(state.lv));
  $("go").textContent = "Shoot (space)";
  slider.start(() => stepTime(state.lv, state.difficulty, state.slow));
}
function press() {
  if (state.busy || !$("win").hidden) return;
  if (!slider.isRunning()) { $("msg").textContent = "Stop the slider on a bright number."; run(); return; }
  state.busy = true;
  const pos = slider.stop(), current = level(state.lv);
  const hit = pos >= current.lo && pos <= current.hi;
  court.shoot(worldOf(state.lv), hit);
  let message;
  if (hit) {
    if (++state.streak >= current.n) {
      state.lv++;
      state.streak = state.miss = 0;
      message = `Goal! You got ${pos}. Level up!`;
    } else message = `Goal! ${pos}. One more in a row.`;
  } else {
    state.streak = 0;
    if (current.tries && ++state.miss < current.tries) message = `You got ${pos}. One try left!`;
    else if (worldOf(state.lv) === 4) {
      state.miss = 0;
      state.lv = START[4];
      message = `The goalie got it! You had ${pos}. Back to the start of World 5.`;
    }
    else { state.miss = 0; message = `Missed with ${pos}. Try this level again.`; }
  }
  $("msg").textContent = react(hit, state.lv === END, $("game")) + " " + message;
  wait = setTimeout(() => {
    if (state.lv === END) {
      $("game").hidden = true;
      $("win").hidden = false;
      $("winText").textContent = `You finished World 5 on ${state.difficulty}.`;
      return;
    }
    if (hit && START.includes(state.lv)) $("msg").textContent = `World ${worldOf(state.lv) + 1}! It’s faster now!`;
    draw();
    run();
  }, 1500);
}
for (const name in DIFFICULTIES) {
  const b = $("diffs").appendChild(document.createElement("button"));
  b.textContent = name;
  b.onclick = () => { state.difficulty = name; goTo(worldOf(Math.min(state.lv, END - 1))); };
}
worldButtons.forEach((b, i) => {
  b.onclick = () => { if (i !== worldOf(state.lv) || !$("win").hidden) goTo(i); b.blur(); };
});
$("go").onclick = press;
$("again").onclick = () => { newCode(); goTo(0); };
setupSecret(() => {
  state.slow = 2;
  state.unlocked = 4;
  court.showClue(false);
  if (state.lv < END) draw();
});
addEventListener("keydown", e => {
  if (e.code !== "Space" || e.target.tagName === "INPUT") return;
  e.preventDefault();
  if (!e.repeat) press();
});
newCode();
draw();
court.rest(0);

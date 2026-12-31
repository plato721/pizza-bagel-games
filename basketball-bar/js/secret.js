const $ = id => document.getElementById(id);
// Lower case letters only, and at most 6 so they fit on the court
const WORDS = [
  "hoop", "dunk", "swish", "court", "bounce", "jump", "pizza", "bagel", "tiger",
  "panda", "zebra", "shark", "eagle", "robot", "rocket", "comet", "moon", "star",
  "cloud", "storm", "river", "beach", "mango", "lemon", "peach", "grape", "cookie",
  "candy", "happy", "lucky", "magic", "pirate", "ninja", "dragon", "wizard", "castle",
];
let code;
export const secretCode = () => code;
export function newCode() {
  const others = WORDS.filter(w => w !== code);
  code = others[Math.floor(Math.random() * others.length)];
}
const matches = () => $("code").value.toLowerCase().replace(/[^a-z]/g, "") === code;
export function setupSecret(onUnlock) {
  const touch = matchMedia("(pointer:coarse)").matches;
  const submit = () => {
    if (!matches()) { $("said").textContent = "That’s not the code. Try again."; return; }
    onUnlock();
    $("code").value = "";
    $("code").blur();
    $("said").textContent = "🦖 ROAR! All worlds are unlocked and the slider is two times slower.";
  };
  $("secret").onclick = () => { $("codebox").hidden = false; $("code").focus(); };
  $("ok").hidden = !touch;
  $("ok").onclick = submit;
  $("code").onkeydown = e => { if (e.key === "Enter") submit(); };
  $("code").oninput = () => { if (touch && matches()) submit(); };
}

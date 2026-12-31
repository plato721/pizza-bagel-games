let audio;
function tune(notes, type) {
  try {
    audio = audio || new AudioContext();
    audio.resume();
    notes.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.12;
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.25);
    });
  } catch (e) { /* sound is optional */ }
}
function confetti(count) {
  const icons = ["🎉", "⭐", "⚽", "🔥", "🎊"];
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "pop";
    s.textContent = icons[i % icons.length];
    s.style.left = Math.random() * 92 + "vw";
    s.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 2400);
  }
}
const HITS = ["GOOOOAL!", "Top corner!", "He’s on fire!", "The crowd goes wild!"];
const MISSES = ["Saved by the post!", "So close!", "Clang! Off the post!", "The goal said no!"];
export function react(hit, won, panel) {
  panel.classList.remove("shake");
  void panel.offsetWidth; // restarts the animation
  if (hit) { tune([523, 659, 784, 1047], "triangle"); confetti(won ? 80 : 20); }
  else { tune([220, 150], "sawtooth"); panel.classList.add("shake"); }
  const list = hit ? HITS : MISSES;
  return list[Math.floor(Math.random() * list.length)];
}

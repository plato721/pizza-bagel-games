export function loadUnlocked() {
  try { return Number(localStorage.getItem("soccer-beaten")) || 0; } catch (e) { return 0; }
}
export function saveUnlocked(world) {
  try { localStorage.setItem("soccer-beaten", world); } catch (e) { /* not saved */ }
}

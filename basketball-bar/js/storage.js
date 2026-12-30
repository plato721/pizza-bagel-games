export function loadUnlocked() {
  try { return Number(localStorage.getItem("beaten")) || 0; } catch (e) { return 0; }
}
export function saveUnlocked(world) {
  try { localStorage.setItem("beaten", world); } catch (e) { /* not saved */ }
}

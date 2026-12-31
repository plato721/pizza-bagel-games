const $ = id => document.getElementById(id);
const matches = () => $("code").value.toLowerCase().replace(/[^a-z]/g, "") === "great";
export function setupSecret(onUnlock) {
  const touch = matchMedia("(pointer:coarse)").matches;
  const submit = () => {
    if (!matches()) { $("said").textContent = "That’s not the code. Try again."; return; }
    onUnlock();
    $("code").value = "";
    $("code").blur();
    $("said").textContent = "🌟 GREAT! All worlds are unlocked and the slider is two times slower.";
  };
  $("secret").onclick = () => { $("codebox").hidden = false; $("code").focus(); };
  $("ok").hidden = !touch;
  $("ok").onclick = submit;
  $("code").onkeydown = e => { if (e.key === "Enter") submit(); };
  $("code").oninput = () => { if (touch && matches()) submit(); };
}

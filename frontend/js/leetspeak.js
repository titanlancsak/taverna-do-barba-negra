/* Leetspeak — substitui letras por números/símbolos. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('lt-input');
  if (!inp) return;
  const out = document.getElementById('lt-output');
  const statusEl = document.getElementById('lt-status');

  const LEET = { a: '4', b: '8', e: '3', g: '6', i: '1', l: '1', o: '0', s: '5', t: '7', z: '2' };

  function run() {
    out.value = inp.value.replace(/[a-zA-Z]/g, (c) => LEET[c.toLowerCase()] || c);
  }
  inp.addEventListener('input', run);
  document.getElementById('lt-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('lt-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();

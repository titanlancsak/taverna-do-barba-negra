/* Cifra de César — deslocamento configurável. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('cz-input');
  if (!inp) return;
  const shift = document.getElementById('cz-shift');
  const shiftVal = document.getElementById('cz-shift-val');
  const out = document.getElementById('cz-output');
  const statusEl = document.getElementById('cz-status');

  function caesar(s, sh) {
    sh = ((sh % 26) + 26) % 26;
    return s.replace(/[a-zA-Z]/g, (c) => {
      const base = c <= 'Z' ? 65 : 97;
      return String.fromCharCode((c.charCodeAt(0) - base + sh) % 26 + base);
    });
  }

  function run() {
    const sh = parseInt(shift.value, 10) || 0;
    if (shiftVal) shiftVal.textContent = sh;
    out.value = caesar(inp.value, sh);
  }
  [inp, shift].forEach((el) => el.addEventListener('input', run));
  document.getElementById('cz-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('cz-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
  run();
})();

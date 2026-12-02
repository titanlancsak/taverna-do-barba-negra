/* Parser de query string / URL → JSON. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('qs-input');
  if (!inp) return;
  const out = document.getElementById('qs-output');
  const statusEl = document.getElementById('qs-status');

  function run() {
    let s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    const qi = s.indexOf('?'); if (qi >= 0) s = s.slice(qi + 1);
    const hi = s.indexOf('#'); if (hi >= 0) s = s.slice(0, hi);
    const params = new URLSearchParams(s);
    const obj = {};
    for (const [k, v] of params) {
      if (k in obj) { if (Array.isArray(obj[k])) obj[k].push(v); else obj[k] = [obj[k], v]; }
      else obj[k] = v;
    }
    out.value = JSON.stringify(obj, null, 2);
  }

  inp.addEventListener('input', run);
  document.getElementById('qs-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('qs-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();

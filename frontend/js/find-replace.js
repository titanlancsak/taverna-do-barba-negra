/* Buscar e substituir — texto simples ou regex. Client-side, ao vivo. */
(function () {
  const src = document.getElementById('fr-src');
  if (!src) return;
  const findEl = document.getElementById('fr-find');
  const replEl = document.getElementById('fr-repl');
  const regex = document.getElementById('fr-regex');
  const ci = document.getElementById('fr-ci');
  const out = document.getElementById('fr-output');
  const statusEl = document.getElementById('fr-status');

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const find = findEl.value;
    if (!find) { out.value = src.value; return; }
    const flags = 'g' + (ci.checked ? 'i' : '');
    let re;
    try { re = new RegExp(regex.checked ? find : escapeRe(find), flags); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効な正規表現'; return; }
    out.value = src.value.replace(re, replEl.value);
  }
  [src, findEl, replEl, regex, ci].forEach((el) => el.addEventListener('input', run));
  document.getElementById('fr-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('fr-clear').addEventListener('click', () => { src.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();

/* Diff de dois JSON (achatados). Mostra +/-/~ por chave. Client-side. */
(function () {
  const a = document.getElementById('jd-a');
  if (!a) return;
  const b = document.getElementById('jd-b');
  const out = document.getElementById('jd-output');
  const statusEl = document.getElementById('jd-status');

  function flatten(obj, prefix, res) {
    if (obj !== null && typeof obj === 'object') {
      const keys = Array.isArray(obj) ? obj.map((_, i) => i) : Object.keys(obj);
      if (keys.length === 0) { res[prefix] = Array.isArray(obj) ? '[]' : '{}'; return res; }
      keys.forEach((k) => flatten(obj[k], prefix ? prefix + '.' + k : String(k), res));
    } else { res[prefix] = JSON.stringify(obj); }
    return res;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    if (!a.value.trim() || !b.value.trim()) { out.innerHTML = ''; return; }
    let fa, fb;
    try { fa = flatten(JSON.parse(a.value), '', {}); fb = flatten(JSON.parse(b.value), '', {}); }
    catch (_) { out.innerHTML = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; return; }
    const keys = [...new Set([...Object.keys(fa), ...Object.keys(fb)])].sort();
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const rows = [];
    keys.forEach((k) => {
      if (!(k in fb)) rows.push(`<span class="diff-del">- ${esc(k)}: ${esc(fa[k])}</span>`);
      else if (!(k in fa)) rows.push(`<span class="diff-add">+ ${esc(k)}: ${esc(fb[k])}</span>`);
      else if (fa[k] !== fb[k]) rows.push(`<span class="diff-chg">~ ${esc(k)}: ${esc(fa[k])} → ${esc(fb[k])}</span>`);
    });
    out.innerHTML = rows.join('') || '<span class="diff-same">差分なし</span>';
  }

  [a, b].forEach((el) => el.addEventListener('input', run));
})();

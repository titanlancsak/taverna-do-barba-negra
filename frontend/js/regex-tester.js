/* Testador de expressões regulares — client-side, destaca as correspondências. */
(function () {
  const pat = document.getElementById('re-pattern');
  if (!pat) return;

  const text = document.getElementById('re-text');
  const flagsWrap = document.querySelector('.flag-chips');
  const statusEl = document.getElementById('re-status');
  const out = document.getElementById('re-output');

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function getFlags() {
    return [...flagsWrap.querySelectorAll('input:checked')].map((i) => i.value).join('');
  }

  function showCount(n) {
    statusEl.className = 'tool-status';
    statusEl.innerHTML = '<span>' + n + '</span> <span>一致</span>';
  }

  function run() {
    const p = pat.value;
    out.innerHTML = '';
    if (!p) { showCount(0); return; }

    const flags = getFlags();
    try {
      new RegExp(p, flags); // valida flags + padrão
    } catch (_) {
      statusEl.className = 'tool-status error';
      statusEl.textContent = '無効な正規表現';
      return;
    }

    // Garante a flag "g" para iterar sobre todas as correspondências.
    const gre = new RegExp(p, flags.includes('g') ? flags : flags + 'g');
    const str = text.value;
    let count = 0, last = 0, html = '', m;
    while ((m = gre.exec(str)) !== null) {
      count++;
      html += esc(str.slice(last, m.index));
      html += '<mark>' + esc(m[0] || '') + '</mark>';
      last = m.index + (m[0] ? m[0].length : 0);
      if (m[0] === '') gre.lastIndex++; // evita loop infinito em match vazio
      if (count > 10000) break;         // guarda-chuva de segurança
    }
    html += esc(str.slice(last));
    showCount(count);
    out.innerHTML = str ? html : '';
  }

  pat.addEventListener('input', run);
  text.addEventListener('input', run);
  flagsWrap.addEventListener('change', run);
})();

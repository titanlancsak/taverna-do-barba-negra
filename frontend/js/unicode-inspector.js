/* Inspetor Unicode — code point, decimal e UTF-8 de cada caractere. */
(function () {
  const inp = document.getElementById('ui-input');
  if (!inp) return;
  const out = document.getElementById('ui-output');
  const statusEl = document.getElementById('ui-status');
  const enc = new TextEncoder();

  function run() {
    const chars = [...inp.value]; // iteração por code point (surrogates juntos)
    out.value = chars.map((ch) => {
      const cp = ch.codePointAt(0);
      const u = 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');
      const utf8 = [...enc.encode(ch)].map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
      let disp = ch;
      if (ch === '\n') disp = '\\n';
      else if (ch === '\t') disp = '\\t';
      else if (ch === ' ') disp = '␠';
      return `${disp}\t${u}\t${cp}\t${utf8}`;
    }).join('\n');
    statusEl.className = 'tool-status';
    statusEl.innerHTML = '<span>' + chars.length + '</span> <span>件</span>';
  }

  inp.addEventListener('input', run);
  document.getElementById('ui-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('ui-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();

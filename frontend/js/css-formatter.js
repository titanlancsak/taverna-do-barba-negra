/* Formatador de CSS — identa regras, blocos e media queries. Client-side. */
(function () {
  const inp = document.getElementById('cf-input');
  if (!inp) return;
  const out = document.getElementById('cf-output');
  const statusEl = document.getElementById('cf-status');

  function format(css) {
    const compact = css.replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
    const pad = (n) => '  '.repeat(n);
    let result = '', indent = 0, token = '';
    for (let k = 0; k < compact.length; k++) {
      const c = compact[k];
      if (c === '{') { result += pad(indent) + token.trim() + ' {\n'; token = ''; indent++; }
      else if (c === '}') {
        if (token.trim()) result += pad(indent) + token.trim().replace(/;?$/, ';') + '\n';
        token = ''; indent = Math.max(0, indent - 1); result += pad(indent) + '}\n';
      } else if (c === ';') { result += pad(indent) + token.trim() + ';\n'; token = ''; }
      else token += c;
    }
    if (token.trim()) result += token.trim() + '\n';
    // normalize "prop:value" spacing only on declaration lines
    result = result.split('\n').map((line) => {
      const m = line.match(/^(\s*)([^:{}]+):\s*(.+);$/);
      return m ? `${m[1]}${m[2].trim()}: ${m[3].trim()};` : line;
    }).join('\n');
    return result.trim() + '\n';
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    if (!inp.value.trim()) { out.value = ''; return; }
    out.value = format(inp.value);
  }
  inp.addEventListener('input', run);
  document.getElementById('cf-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました';
    });
  });
  run();
})();

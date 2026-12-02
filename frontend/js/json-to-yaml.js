/* JSON → YAML. Serializador próprio (subconjunto comum). Client-side. */
(function () {
  const inp = document.getElementById('jy-input');
  if (!inp) return;

  const out = document.getElementById('jy-output');
  const statusEl = document.getElementById('jy-status');

  function needsQuote(s) {
    return s === '' ||
      /^[\s]|[\s]$/.test(s) ||
      /^(true|false|null|yes|no|on|off|~)$/i.test(s) ||
      /^[-?:,\[\]{}#&*!|>'"%@`]/.test(s) ||
      /^-?\d/.test(s) ||
      /[:#]\s|\n/.test(s);
  }
  function quote(s) { return '"' + s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n') + '"'; }
  function key(k) { return needsQuote(k) ? quote(k) : k; }
  function scalar(v) {
    if (v === null) return 'null';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (typeof v === 'number') return String(v);
    const s = String(v);
    return needsQuote(s) ? quote(s) : s;
  }

  function ser(obj, indent) {
    const pad = '  '.repeat(indent);
    if (Array.isArray(obj)) {
      if (!obj.length) return pad + '[]';
      return obj.map((item) => {
        if (item !== null && typeof item === 'object' && (Array.isArray(item) ? item.length : Object.keys(item).length)) {
          const sub = ser(item, indent + 1).split('\n');
          return pad + '- ' + sub[0].replace(/^\s+/, '') + (sub.length > 1 ? '\n' + sub.slice(1).join('\n') : '');
        }
        return pad + '- ' + scalar(item);
      }).join('\n');
    }
    if (obj !== null && typeof obj === 'object') {
      const keys = Object.keys(obj);
      if (!keys.length) return pad + '{}';
      return keys.map((k) => {
        const v = obj[k];
        const isObj = v !== null && typeof v === 'object';
        const nonEmpty = isObj && (Array.isArray(v) ? v.length : Object.keys(v).length);
        if (nonEmpty) return pad + key(k) + ':\n' + ser(v, indent + 1);
        if (isObj) return pad + key(k) + ': ' + (Array.isArray(v) ? '[]' : '{}');
        return pad + key(k) + ': ' + scalar(v);
      }).join('\n');
    }
    return pad + scalar(obj);
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const raw = inp.value.trim();
    if (!raw) { out.value = ''; return; }
    let data;
    try { data = JSON.parse(raw); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; return; }
    out.value = ser(data, 0);
  }

  inp.addEventListener('input', run);
  document.getElementById('jy-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('jy-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();

/* HTML → texto puro (remove tags). Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('ht-input');
  if (!inp) return;
  const out = document.getElementById('ht-output');
  const statusEl = document.getElementById('ht-status');

  function run() {
    const doc = new DOMParser().parseFromString(inp.value, 'text/html');
    doc.querySelectorAll('script, style').forEach((e) => e.remove());
    out.value = (doc.body.textContent || '').replace(/\n[ \t]*\n[ \t]*\n+/g, '\n\n').trim();
  }

  inp.addEventListener('input', run);
  document.getElementById('ht-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('ht-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();

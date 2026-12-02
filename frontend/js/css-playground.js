/* CSS playground — HTML + CSS ao vivo num iframe sandbox. Client-side. */
(function () {
  const html = document.getElementById('pg-html');
  if (!html) return;
  const css = document.getElementById('pg-css');
  const frame = document.getElementById('pg-frame');

  function render() {
    frame.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:12px;font-family:system-ui,sans-serif;color:#111;background:#fff}\n${css.value}</style></head><body>${html.value}</body></html>`;
  }
  let t = null;
  [html, css].forEach((e) => e.addEventListener('input', () => { clearTimeout(t); t = setTimeout(render, 150); }));
  render();
})();

/* Visualizador de SVG — renderiza com segurança (sem scripts). Client-side. */
(function () {
  const inp = document.getElementById('sv-input');
  if (!inp) return;
  const box = document.getElementById('sv-preview');
  const info = document.getElementById('sv-info');
  const statusEl = document.getElementById('sv-status');

  function sanitize(svg) {
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    if (doc.querySelector('parsererror') || doc.documentElement.tagName.toLowerCase() !== 'svg') return null;
    doc.querySelectorAll('script').forEach((n) => n.remove());
    doc.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((a) => { if (/^on/i.test(a.name)) el.removeAttribute(a.name); });
    });
    return doc.documentElement;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const svg = inp.value.trim();
    if (!svg) { box.innerHTML = ''; info.textContent = ''; return; }
    const node = sanitize(svg);
    if (!node) { box.innerHTML = ''; statusEl.className = 'tool-status error'; statusEl.textContent = 'SVGを解析できません'; return; }
    box.innerHTML = '';
    box.appendChild(node.cloneNode(true));
    const vb = node.getAttribute('viewBox') || '—';
    info.textContent = `viewBox: ${vb} · ${new Blob([svg]).size} bytes`;
  }
  inp.addEventListener('input', run);
  run();
})();

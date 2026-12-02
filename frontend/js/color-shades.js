/* Tons de uma cor — tints (claros) e shades (escuros). Client-side. */
(function () {
  const base = document.getElementById('cs-base');
  if (!base) return;
  const steps = document.getElementById('cs-steps');
  const out = document.getElementById('cs-out');
  const statusEl = document.getElementById('cs-status');

  function hexToRgb(h) { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
  function toHex(c) { return '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
  function mix(c, target, t) { return c.map((v, i) => v + (target[i] - v) * t); }

  function build() {
    const n = Math.min(13, Math.max(3, parseInt(steps.value, 10) || 9));
    steps.value = n;
    const rgb = hexToRgb(base.value);
    const half = Math.floor(n / 2);
    const colors = [];
    for (let i = half; i >= 1; i--) colors.push(mix(rgb, [255, 255, 255], i / (half + 1)));
    colors.push(rgb);
    const darkN = n - half - 1;
    for (let i = 1; i <= darkN; i++) colors.push(mix(rgb, [0, 0, 0], i / (darkN + 1)));
    out.innerHTML = colors.map((c) => {
      const hx = toHex(c);
      return `<button type="button" class="pal-swatch" data-hex="${hx}" style="background:${hx}"><span>${hx}</span></button>`;
    }).join('');
  }

  out.addEventListener('click', (e) => {
    const sw = e.target.closest('.pal-swatch');
    if (!sw) return;
    navigator.clipboard.writeText(sw.dataset.hex).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  base.addEventListener('input', build);
  steps.addEventListener('input', build);
  build();
})();

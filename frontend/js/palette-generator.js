/* Gerador de paleta — gera esquemas de cores a partir de uma cor base (HSL). */
(function () {
  const base = document.getElementById('pal-base');
  if (!base) return;

  const scheme = document.getElementById('pal-scheme');
  const out = document.getElementById('pal-out');
  const statusEl = document.getElementById('pal-status');

  function hexToHsl(hex) {
    hex = hex.replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16) / 255;
    const g = parseInt(hex.slice(2, 4), 16) / 255;
    const b = parseInt(hex.slice(4, 6), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4;
      }
      h /= 6;
    }
    return [h * 360, s * 100, l * 100];
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;
    let r, g, b;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    const to = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
    return '#' + to(r) + to(g) + to(b);
  }

  function build() {
    const [h, s, l] = hexToHsl(base.value);
    let colors;
    switch (scheme.value) {
      case 'complementary': colors = [[h, s, l], [h + 180, s, l]]; break;
      case 'analogous': colors = [[h - 30, s, l], [h, s, l], [h + 30, s, l]]; break;
      case 'triadic': colors = [[h, s, l], [h + 120, s, l], [h + 240, s, l]]; break;
      default: colors = [
        [h, s, Math.max(12, l - 30)], [h, s, Math.max(22, l - 15)], [h, s, l],
        [h, s, Math.min(88, l + 15)], [h, s, Math.min(95, l + 30)],
      ];
    }
    out.innerHTML = colors.map(([hh, ss, ll]) => {
      const hex = hslToHex(hh, ss, ll);
      return `<button type="button" class="pal-swatch" data-hex="${hex}" style="background:${hex}"><span>${hex}</span></button>`;
    }).join('');
  }

  out.addEventListener('click', (e) => {
    const sw = e.target.closest('.pal-swatch');
    if (!sw) return;
    navigator.clipboard.writeText(sw.dataset.hex).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  base.addEventListener('input', build);
  scheme.addEventListener('change', build);
  build();
})();

/* Conversor de cor — HEX → RGB / HSL (e picker). Client-side, ao vivo. */
(function () {
  const pick = document.getElementById('co-pick');
  if (!pick) return;
  const hex = document.getElementById('co-hex');
  const rgb = document.getElementById('co-rgb');
  const hsl = document.getElementById('co-hsl');
  const statusEl = document.getElementById('co-status');

  function hexToRgb(h) {
    h = h.replace('#', '').trim();
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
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
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
  }

  function update(h) {
    const r = hexToRgb(h);
    if (!r) { statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; return; }
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const norm = '#' + r.map((v) => v.toString(16).padStart(2, '0')).join('');
    pick.value = norm;
    rgb.value = `rgb(${r[0]}, ${r[1]}, ${r[2]})`;
    const [H, S, L] = rgbToHsl(r[0], r[1], r[2]);
    hsl.value = `hsl(${H}, ${S}%, ${L}%)`;
  }

  pick.addEventListener('input', () => { hex.value = pick.value; update(pick.value); });
  hex.addEventListener('input', () => update(hex.value));
  update(hex.value);
})();

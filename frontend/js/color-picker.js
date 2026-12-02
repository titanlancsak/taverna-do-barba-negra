/* Color picker — HEX / RGB / HSL, client-side. */
(function () {
  const input = document.getElementById('cp-input');
  if (!input) return;

  const preview = document.getElementById('cp-preview');
  const hexEl = document.getElementById('cp-hex');
  const rgbEl = document.getElementById('cp-rgb');
  const hslEl = document.getElementById('cp-hsl');
  const status = document.getElementById('status-message');

  function hexToRgb(hex) {
    return {
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16),
    };
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0; const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function update() {
    const hex = input.value;
    const { r, g, b } = hexToRgb(hex);
    const { h, s, l } = rgbToHsl(r, g, b);
    preview.style.background = hex;
    hexEl.value = hex.toUpperCase();
    rgbEl.value = `rgb(${r}, ${g}, ${b})`;
    hslEl.value = `hsl(${h}, ${s}%, ${l}%)`;
  }

  input.addEventListener('input', update);

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = document.getElementById(btn.dataset.copy).value;
      navigator.clipboard.writeText(val).then(() => {
        status.textContent = 'コピーしました';
        setTimeout(() => { status.textContent = ''; }, 1500);
      });
    });
  });

  update();
})();

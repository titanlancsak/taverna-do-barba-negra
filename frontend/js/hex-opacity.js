/* HEX + opacidade → #RRGGBBAA e rgba(). Client-side, ao vivo. */
(function () {
  const color = document.getElementById('ho-color');
  if (!color) return;
  const opacity = document.getElementById('ho-opacity');
  const opVal = document.getElementById('ho-opacity-val');
  const hex8 = document.getElementById('ho-hex8');
  const rgbaEl = document.getElementById('ho-rgba');
  const preview = document.getElementById('ho-preview');

  function build() {
    const pct = parseInt(opacity.value, 10);
    if (opVal) opVal.textContent = pct + '%';
    const a = pct / 100;
    const alphaHex = Math.round(a * 255).toString(16).padStart(2, '0');
    const h = color.value.replace('#', '');
    hex8.value = ('#' + h + alphaHex).toUpperCase();
    const r = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    const css = `rgba(${r[0]}, ${r[1]}, ${r[2]}, ${a})`;
    rgbaEl.value = css;
    if (preview) preview.style.background = css;
  }

  [color, opacity].forEach((el) => el.addEventListener('input', build));
  build();
})();

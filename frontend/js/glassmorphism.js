/* Gerador de glassmorphism (vidro fosco). Client-side. */
(function () {
  const blur = document.getElementById('gm-blur');
  if (!blur) return;
  const opacity = document.getElementById('gm-opacity');
  const color = document.getElementById('gm-color');
  const preview = document.getElementById('gm-preview');
  const css = document.getElementById('gm-css');
  const statusEl = document.getElementById('gm-status');

  function rgba(hex, a) {
    const r = [0, 2, 4].map((i) => parseInt(hex.replace('#', '').slice(i, i + 2), 16));
    return `rgba(${r[0]}, ${r[1]}, ${r[2]}, ${a})`;
  }

  function build() {
    const b = parseInt(blur.value, 10);
    const a = (parseInt(opacity.value, 10) / 100).toFixed(2);
    const bg = rgba(color.value, a);
    preview.style.background = bg;
    preview.style.backdropFilter = `blur(${b}px)`;
    preview.style.webkitBackdropFilter = `blur(${b}px)`;
    css.value = `background: ${bg};\nbackdrop-filter: blur(${b}px);\n-webkit-backdrop-filter: blur(${b}px);\n` +
      `border: 1px solid rgba(255, 255, 255, 0.18);\nborder-radius: 16px;`;
    [['gm-blur', 'px'], ['gm-opacity', '%']]
      .forEach(([id, u]) => { const v = document.getElementById(id + '-val'); if (v) v.textContent = document.getElementById(id).value + u; });
  }

  [blur, opacity, color].forEach((el) => el.addEventListener('input', build));
  document.getElementById('gm-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  build();
})();

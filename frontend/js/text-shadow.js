/* Gerador de text-shadow — sliders + preview + copiar código. */
(function () {
  const x = document.getElementById('tsh-x');
  if (!x) return;
  const y = document.getElementById('tsh-y');
  const blur = document.getElementById('tsh-blur');
  const color = document.getElementById('tsh-color');
  const preview = document.getElementById('tsh-preview');
  const css = document.getElementById('tsh-css');
  const statusEl = document.getElementById('tsh-status');

  function build() {
    const val = `${x.value}px ${y.value}px ${blur.value}px ${color.value}`;
    preview.style.textShadow = val;
    css.value = `text-shadow: ${val};`;
    [['tsh-x', 'px'], ['tsh-y', 'px'], ['tsh-blur', 'px']]
      .forEach(([id, u]) => { const v = document.getElementById(id + '-val'); if (v) v.textContent = document.getElementById(id).value + u; });
  }

  [x, y, blur, color].forEach((el) => el.addEventListener('input', build));
  document.getElementById('tsh-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  build();
})();

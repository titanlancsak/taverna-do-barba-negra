/* Gerador de box-shadow — sliders + preview ao vivo + copiar código. */
(function () {
  const x = document.getElementById('sh-x');
  if (!x) return;

  const y = document.getElementById('sh-y');
  const blur = document.getElementById('sh-blur');
  const spread = document.getElementById('sh-spread');
  const color = document.getElementById('sh-color');
  const inset = document.getElementById('sh-inset');
  const preview = document.getElementById('sh-preview');
  const css = document.getElementById('sh-css');
  const statusEl = document.getElementById('sh-status');

  function build() {
    const val = `${inset.checked ? 'inset ' : ''}${x.value}px ${y.value}px ${blur.value}px ${spread.value}px ${color.value}`;
    preview.style.boxShadow = val;
    css.value = `box-shadow: ${val};`;
    [['sh-x-val', x], ['sh-y-val', y], ['sh-blur-val', blur], ['sh-spread-val', spread]]
      .forEach(([id, el]) => { const v = document.getElementById(id); if (v) v.textContent = el.value + 'px'; });
  }

  [x, y, blur, spread, color, inset].forEach((el) => el.addEventListener('input', build));
  document.getElementById('sh-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  build();
})();

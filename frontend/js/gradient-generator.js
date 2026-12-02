/* Gerador de gradiente CSS — preview ao vivo + copiar código. Client-side. */
(function () {
  const c1 = document.getElementById('grad-c1');
  if (!c1) return;

  const c2 = document.getElementById('grad-c2');
  const angle = document.getElementById('grad-angle');
  const angleVal = document.getElementById('grad-angle-val');
  const type = document.getElementById('grad-type');
  const preview = document.getElementById('grad-preview');
  const css = document.getElementById('grad-css');
  const statusEl = document.getElementById('grad-status');

  function build() {
    const isRadial = type.value === 'radial';
    const g = isRadial
      ? `radial-gradient(circle, ${c1.value}, ${c2.value})`
      : `linear-gradient(${angle.value}deg, ${c1.value}, ${c2.value})`;
    preview.style.background = g;
    css.value = `background: ${g};`;
    if (angleVal) angleVal.textContent = angle.value + '°';
    angle.disabled = isRadial;
  }

  [c1, c2, angle, type].forEach((el) => el.addEventListener('input', build));
  document.getElementById('grad-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  build();
})();

/* Playground de filtros CSS — sliders + preview + copiar código. */
(function () {
  const blur = document.getElementById('cf-blur');
  if (!blur) return;
  const bright = document.getElementById('cf-bright');
  const contrast = document.getElementById('cf-contrast');
  const gray = document.getElementById('cf-gray');
  const sepia = document.getElementById('cf-sepia');
  const sat = document.getElementById('cf-sat');
  const preview = document.getElementById('cf-preview');
  const css = document.getElementById('cf-css');
  const statusEl = document.getElementById('cf-status');

  function build() {
    const f = `blur(${blur.value}px) brightness(${bright.value}%) contrast(${contrast.value}%) ` +
      `grayscale(${gray.value}%) sepia(${sepia.value}%) saturate(${sat.value}%)`;
    preview.style.filter = f;
    css.value = `filter: ${f};`;
    [['cf-blur', 'px'], ['cf-bright', '%'], ['cf-contrast', '%'], ['cf-gray', '%'], ['cf-sepia', '%'], ['cf-sat', '%']]
      .forEach(([id, u]) => { const v = document.getElementById(id + '-val'); if (v) v.textContent = document.getElementById(id).value + u; });
  }

  [blur, bright, contrast, gray, sepia, sat].forEach((el) => el.addEventListener('input', build));
  document.getElementById('cf-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  build();
})();

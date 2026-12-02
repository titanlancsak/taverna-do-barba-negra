/* Gerador de blob orgânico via border-radius. Client-side. */
(function () {
  const box = document.getElementById('bl-box');
  if (!box) return;
  const vary = document.getElementById('bl-var');
  const varVal = document.getElementById('bl-var-val');
  const css = document.getElementById('bl-css');
  let current = '';

  function rnd(min, max) { return Math.round(min + Math.random() * (max - min)); }

  function build() {
    const v = parseInt(vary.value, 10); // 0..40 variance around 50%
    if (varVal) varVal.textContent = v + '%';
    const h = [rnd(50 - v, 50 + v), rnd(50 - v, 50 + v), rnd(50 - v, 50 + v), rnd(50 - v, 50 + v)];
    const vv = [rnd(50 - v, 50 + v), rnd(50 - v, 50 + v), rnd(50 - v, 50 + v), rnd(50 - v, 50 + v)];
    current = `${h[0]}% ${100 - h[0]}% ${100 - h[2]}% ${h[2]}% / ${vv[0]}% ${vv[1]}% ${100 - vv[1]}% ${100 - vv[0]}%`;
    box.style.borderRadius = current;
    css.value = `border-radius: ${current};`;
  }
  vary.addEventListener('input', build);
  document.getElementById('bl-random').addEventListener('click', build);
  document.getElementById('bl-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      const st = document.getElementById('bl-status');
      st.className = 'tool-status'; st.textContent = 'コピーしました';
    });
  });
  build();
})();

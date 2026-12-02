/* Gerador neo-brutalismo: bordas grossas e sombras duras. Client-side. */
(function () {
  const bg = document.getElementById('nb-bg');
  if (!bg) return;
  const border = document.getElementById('nb-border');
  const offset = document.getElementById('nb-offset');
  const offsetVal = document.getElementById('nb-offset-val');
  const bw = document.getElementById('nb-bw');
  const bwVal = document.getElementById('nb-bw-val');
  const radius = document.getElementById('nb-radius');
  const radiusVal = document.getElementById('nb-radius-val');
  const box = document.getElementById('nb-box');
  const css = document.getElementById('nb-css');

  function build() {
    const o = offset.value + 'px', w = bw.value + 'px', r = radius.value + 'px';
    if (offsetVal) offsetVal.textContent = o;
    if (bwVal) bwVal.textContent = w;
    if (radiusVal) radiusVal.textContent = r;
    const decl = `background: ${bg.value};\n  border: ${w} solid ${border.value};\n  box-shadow: ${o} ${o} 0 ${border.value};\n  border-radius: ${r};`;
    css.value = `.card {\n  ${decl}\n  padding: 24px;\n}`;
    box.style.cssText = decl.replace(/\n\s*/g, ' ');
  }
  [bg, border, offset, bw, radius].forEach((e) => e.addEventListener('input', build));
  document.getElementById('nb-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      const st = document.getElementById('nb-status');
      st.className = 'tool-status'; st.textContent = 'コピーしました';
    });
  });
  build();
})();

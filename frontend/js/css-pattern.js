/* Gerador de padrões CSS (dots/grid/stripes/checks) como background. Client-side. */
(function () {
  const type = document.getElementById('cp-type');
  if (!type) return;
  const fg = document.getElementById('cp-fg');
  const bgc = document.getElementById('cp-bg');
  const size = document.getElementById('cp-size');
  const sizeVal = document.getElementById('cp-size-val');
  const box = document.getElementById('cp-box');
  const css = document.getElementById('cp-css');

  function build() {
    const s = parseInt(size.value, 10);
    if (sizeVal) sizeVal.textContent = s + 'px';
    const f = fg.value, b = bgc.value;
    let decl;
    if (type.value === 'dots') {
      decl = `background-color: ${b};\n  background-image: radial-gradient(${f} 2px, transparent 2px);\n  background-size: ${s}px ${s}px;`;
    } else if (type.value === 'grid') {
      decl = `background-color: ${b};\n  background-image: linear-gradient(${f} 1px, transparent 1px), linear-gradient(90deg, ${f} 1px, transparent 1px);\n  background-size: ${s}px ${s}px;`;
    } else if (type.value === 'stripes') {
      decl = `background: repeating-linear-gradient(45deg, ${f} 0 ${s / 2}px, ${b} ${s / 2}px ${s}px);`;
    } else {
      decl = `background-color: ${b};\n  background-image: conic-gradient(${f} 25%, transparent 0 50%, ${f} 0 75%, transparent 0);\n  background-size: ${s}px ${s}px;`;
    }
    css.value = `.pattern {\n  ${decl}\n}`;
    box.style.cssText = decl.replace(/\n\s*/g, ' ');
  }
  [type, fg, bgc, size].forEach((e) => e.addEventListener('input', build));
  document.getElementById('cp-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      const st = document.getElementById('cp-status');
      st.className = 'tool-status'; st.textContent = 'コピーしました';
    });
  });
  build();
})();

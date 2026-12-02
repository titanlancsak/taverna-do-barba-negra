/* Gerador de botão CSS (solid/outline/soft/neo) com :hover. Client-side. */
(function () {
  const bg = document.getElementById('cb-bg');
  if (!bg) return;
  const fg = document.getElementById('cb-fg');
  const radius = document.getElementById('cb-radius');
  const radiusVal = document.getElementById('cb-radius-val');
  const style = document.getElementById('cb-style');
  const text = document.getElementById('cb-text');
  const btn = document.getElementById('cb-demo');
  const css = document.getElementById('cb-css');

  function build() {
    const r = radius.value + 'px';
    const s = style.value;
    if (radiusVal) radiusVal.textContent = r;
    btn.textContent = text.value || 'Button';
    let decl;
    if (s === 'solid') decl = `background: ${bg.value};\n  color: ${fg.value};\n  border: none;`;
    else if (s === 'outline') decl = `background: transparent;\n  color: ${bg.value};\n  border: 2px solid ${bg.value};`;
    else if (s === 'soft') decl = `background: ${bg.value}22;\n  color: ${bg.value};\n  border: none;`;
    else decl = `background: ${bg.value};\n  color: ${fg.value};\n  border: 2px solid #111;\n  box-shadow: 4px 4px 0 #111;`;
    const hover = s === 'neo'
      ? '  transform: translate(2px, 2px);\n  box-shadow: 2px 2px 0 #111;'
      : '  filter: brightness(1.08);';
    css.value = `.btn {\n  ${decl}\n  padding: 10px 22px;\n  border-radius: ${r};\n  font-weight: 600;\n  cursor: pointer;\n  transition: all .15s ease;\n}\n.btn:hover {\n${hover}\n}`;
    btn.style.cssText = decl.replace(/\n\s*/g, ' ') + `padding:10px 22px;border-radius:${r};font-weight:600;cursor:pointer;transition:all .15s ease;`;
  }
  [bg, fg, radius, style, text].forEach((e) => e.addEventListener('input', build));
  document.getElementById('cb-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      const st = document.getElementById('cb-status');
      st.className = 'tool-status'; st.textContent = 'コピーしました';
    });
  });
  build();
})();

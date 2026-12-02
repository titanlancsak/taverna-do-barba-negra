/* Gerador de mesh gradient (vários radial-gradients). Client-side. */
(function () {
  const c1 = document.getElementById('mg-c1');
  if (!c1) return;
  const c2 = document.getElementById('mg-c2');
  const c3 = document.getElementById('mg-c3');
  const c4 = document.getElementById('mg-c4');
  const box = document.getElementById('mg-box');
  const css = document.getElementById('mg-css');
  let pos = [[12, 18], [85, 20], [20, 85], [80, 80]];

  function rndPos() { pos = pos.map(() => [Math.round(Math.random() * 100), Math.round(Math.random() * 100)]); build(); }

  function build() {
    const cols = [c1.value, c2.value, c3.value, c4.value];
    const layers = cols.map((c, i) => `radial-gradient(at ${pos[i][0]}% ${pos[i][1]}%, ${c} 0px, transparent 55%)`);
    const decl = `background-color: ${cols[0]};\n  background-image:\n    ${layers.join(',\n    ')};`;
    css.value = `.mesh {\n  ${decl}\n}`;
    box.style.cssText = decl.replace(/\n\s*/g, ' ');
  }
  [c1, c2, c3, c4].forEach((e) => e.addEventListener('input', build));
  document.getElementById('mg-random').addEventListener('click', rndPos);
  document.getElementById('mg-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      const st = document.getElementById('mg-status');
      st.className = 'tool-status'; st.textContent = 'コピーしました';
    });
  });
  build();
})();

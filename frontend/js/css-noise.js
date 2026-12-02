/* Gerador de textura de grão (ruído) como SVG inline em background-image. Client-side. */
(function () {
  const opacity = document.getElementById('cn-opacity');
  if (!opacity) return;
  const opacityVal = document.getElementById('cn-opacity-val');
  const freq = document.getElementById('cn-freq');
  const freqVal = document.getElementById('cn-freq-val');
  const box = document.getElementById('cn-box');
  const css = document.getElementById('cn-css');

  function build() {
    const o = (parseInt(opacity.value, 10) / 100).toFixed(2);
    const f = (parseInt(freq.value, 10) / 100).toFixed(2);
    if (opacityVal) opacityVal.textContent = opacity.value + '%';
    if (freqVal) freqVal.textContent = f;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='${o}'/></svg>`;
    const url = `url("data:image/svg+xml,${svg.replace(/"/g, "'").replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}")`;
    const decl = `background-color: #1b1738;\n  background-image: ${url};`;
    css.value = `.noise {\n  ${decl}\n}`;
    box.style.cssText = decl.replace(/\n\s*/g, ' ');
  }
  [opacity, freq].forEach((e) => e.addEventListener('input', build));
  document.getElementById('cn-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      const st = document.getElementById('cn-status');
      st.className = 'tool-status'; st.textContent = 'コピーしました';
    });
  });
  build();
})();

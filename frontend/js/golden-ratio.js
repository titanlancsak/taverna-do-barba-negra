/* Calculadora de razão áurea (φ) + escala tipográfica. Client-side. */
(function () {
  const base = document.getElementById('gr-base');
  if (!base) return;
  const larger = document.getElementById('gr-larger');
  const smaller = document.getElementById('gr-smaller');
  const scale = document.getElementById('gr-scale');
  const PHI = 1.6180339887498949;

  function run() {
    const b = parseFloat(base.value);
    if (isNaN(b)) { larger.value = ''; smaller.value = ''; scale.value = ''; return; }
    larger.value = `${+(b * PHI).toFixed(3)}px`;
    smaller.value = `${+(b / PHI).toFixed(3)}px`;
    const lines = [];
    for (let n = 0; n < 6; n++) lines.push(`--step-${n}: ${+(b * Math.pow(PHI, n)).toFixed(2)}px;`);
    scale.value = lines.join('\n');
  }
  base.addEventListener('input', run);
  document.getElementById('gr-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(scale.value).then(() => {
      const s = document.getElementById('gr-status');
      s.className = 'tool-status'; s.textContent = 'コピーしました';
    });
  });
  run();
})();

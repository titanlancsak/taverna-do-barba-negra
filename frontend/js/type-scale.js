/* Escala tipográfica — gera tamanhos a partir de uma base e uma razão. */
(function () {
  const base = document.getElementById('ts-base');
  if (!base) return;

  const ratio = document.getElementById('ts-ratio');
  const steps = document.getElementById('ts-steps');
  const out = document.getElementById('ts-out');

  function build() {
    const b = parseFloat(base.value) || 16;
    const r = parseFloat(ratio.value) || 1.25;
    const n = Math.min(12, Math.max(1, parseInt(steps.value, 10) || 6));
    let html = '';
    for (let i = n - 1; i >= 0; i--) {
      const size = b * Math.pow(r, i);
      html += `<div class="ts-row"><span class="ts-size">${size.toFixed(1)}px</span>` +
              `<span class="ts-sample" style="font-size:${Math.min(size, 72)}px">Aa</span></div>`;
    }
    out.innerHTML = html;
  }

  [base, ratio, steps].forEach((el) => el.addEventListener('input', build));
  build();
})();

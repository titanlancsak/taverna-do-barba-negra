/* Gerador de escala de espaçamento como tokens CSS. Client-side. */
(function () {
  const baseEl = document.getElementById('sp-base');
  if (!baseEl) return;
  const stepsEl = document.getElementById('sp-steps');
  const root = document.getElementById('sp-root');
  const out = document.getElementById('sp-out');

  function run() {
    const base = parseFloat(baseEl.value);
    const steps = parseInt(stepsEl.value, 10);
    const r = parseFloat(root.value) || 16;
    if (isNaN(base) || isNaN(steps) || steps < 1) { out.value = ''; return; }
    const lines = [':root {'];
    for (let i = 1; i <= Math.min(steps, 24); i++) {
      const px = base * i;
      lines.push(`  --space-${i}: ${+px.toFixed(2)}px; /* ${+(px / r).toFixed(3)}rem */`);
    }
    lines.push('}');
    out.value = lines.join('\n');
  }
  [baseEl, stepsEl, root].forEach((e) => e.addEventListener('input', run));
  document.getElementById('sp-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(out.value).then(() => {
      const s = document.getElementById('sp-status');
      s.className = 'tool-status'; s.textContent = 'コピーしました';
    });
  });
  run();
})();

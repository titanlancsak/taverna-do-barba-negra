/* Medidor de força de senha (entropia estimada). 100% client-side. */
(function () {
  const inp = document.getElementById('ps-input');
  if (!inp) return;
  const meter = document.getElementById('ps-meter');
  const levelEl = document.getElementById('ps-level');
  const bitsEl = document.getElementById('ps-bits');
  const lenEl = document.getElementById('ps-len');

  const LEVELS = ['弱い', '普通', '良い', '強い'];
  const COLORS = ['#e5565b', '#f2a65c', '#c9b24a', '#34d399'];

  function run() {
    const p = inp.value;
    let size = 0;
    if (/[a-z]/.test(p)) size += 26;
    if (/[A-Z]/.test(p)) size += 26;
    if (/[0-9]/.test(p)) size += 10;
    if (/[^a-zA-Z0-9]/.test(p)) size += 33;
    const bits = p ? Math.round(p.length * Math.log2(size || 1)) : 0;
    let lvl = 0;
    if (bits >= 80) lvl = 3; else if (bits >= 60) lvl = 2; else if (bits >= 40) lvl = 1; else lvl = 0;

    levelEl.textContent = p ? LEVELS[lvl] : '';
    levelEl.style.color = p ? COLORS[lvl] : '';
    bitsEl.textContent = bits;
    lenEl.textContent = p.length;
    [...meter.children].forEach((seg, i) => {
      seg.style.background = (p && i <= lvl) ? COLORS[lvl] : 'var(--surface-hover)';
    });
  }

  inp.addEventListener('input', run);
  run();
})();

/* Gerador de CSS clamp() fluido entre dois tamanhos de viewport. Client-side. */
(function () {
  const minvw = document.getElementById('cl-minvw');
  if (!minvw) return;
  const maxvw = document.getElementById('cl-maxvw');
  const minsz = document.getElementById('cl-minsz');
  const maxsz = document.getElementById('cl-maxsz');
  const root = document.getElementById('cl-root');
  const out = document.getElementById('cl-out');

  function run() {
    const v1 = parseFloat(minvw.value), v2 = parseFloat(maxvw.value);
    const s1 = parseFloat(minsz.value), s2 = parseFloat(maxsz.value);
    const r = parseFloat(root.value) || 16;
    if ([v1, v2, s1, s2].some(isNaN) || v2 === v1) { out.value = ''; return; }
    const slope = (s2 - s1) / (v2 - v1);
    const yInt = s1 - slope * v1;
    const pref = `${+(yInt / r).toFixed(4)}rem + ${+(slope * 100).toFixed(4)}vw`;
    const lo = Math.min(s1, s2) / r, hi = Math.max(s1, s2) / r;
    out.value = `clamp(${+lo.toFixed(4)}rem, ${pref}, ${+hi.toFixed(4)}rem)`;
  }
  [minvw, maxvw, minsz, maxsz, root].forEach((e) => e.addEventListener('input', run));
  document.getElementById('cl-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(out.value).then(() => {
      const s = document.getElementById('cl-status');
      s.className = 'tool-status'; s.textContent = 'コピーしました';
    });
  });
  run();
})();

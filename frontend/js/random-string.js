/* Gerador de string aleatória — conjuntos de caracteres à escolha (crypto). */
(function () {
  const lenEl = document.getElementById('rs-length');
  if (!lenEl) return;

  const upper = document.getElementById('rs-upper');
  const lower = document.getElementById('rs-lower');
  const num = document.getElementById('rs-num');
  const sym = document.getElementById('rs-sym');
  const out = document.getElementById('rs-output');
  const statusEl = document.getElementById('rs-status');

  const SETS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    num: '0123456789',
    sym: '!@#$%^&*()-_=+[]{};:,.?/',
  };

  function clamp(v, min, max, def) {
    v = parseInt(v, 10);
    if (!Number.isFinite(v)) return def;
    return Math.min(max, Math.max(min, v));
  }

  function generate() {
    let pool = '';
    if (upper.checked) pool += SETS.upper;
    if (lower.checked) pool += SETS.lower;
    if (num.checked) pool += SETS.num;
    if (sym.checked) pool += SETS.sym;
    if (!pool) { pool = SETS.lower; lower.checked = true; }

    const len = clamp(lenEl.value, 1, 512, 24);
    lenEl.value = len;
    const buf = crypto.getRandomValues(new Uint32Array(len));
    let s = '';
    for (let i = 0; i < len; i++) s += pool[buf[i] % pool.length];
    out.value = s;
    statusEl.className = 'tool-status';
    statusEl.textContent = '';
  }

  [upper, lower, num, sym].forEach((el) => el.addEventListener('change', generate));
  document.getElementById('rs-gen').addEventListener('click', generate);
  document.getElementById('rs-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  generate();
})();

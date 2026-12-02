/* Gerador de border-radius — 4 cantos + preview ao vivo + copiar código. */
(function () {
  const tl = document.getElementById('br-tl');
  if (!tl) return;

  const tr = document.getElementById('br-tr');
  const brc = document.getElementById('br-br');
  const bl = document.getElementById('br-bl');
  const preview = document.getElementById('br-preview');
  const css = document.getElementById('br-css');
  const statusEl = document.getElementById('br-status');

  function build() {
    const val = `${tl.value}px ${tr.value}px ${brc.value}px ${bl.value}px`;
    preview.style.borderRadius = val;
    css.value = `border-radius: ${val};`;
    [['br-tl-val', tl], ['br-tr-val', tr], ['br-br-val', brc], ['br-bl-val', bl]]
      .forEach(([id, el]) => { const v = document.getElementById(id); if (v) v.textContent = el.value + 'px'; });
  }

  [tl, tr, brc, bl].forEach((el) => el.addEventListener('input', build));
  document.getElementById('br-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  build();
})();

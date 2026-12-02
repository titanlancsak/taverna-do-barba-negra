/* Ordenar linhas — alfabético asc/desc, opção ignorar maiúsculas. Client-side. */
(function () {
  const inp = document.getElementById('sl-input');
  if (!inp) return;

  const out = document.getElementById('sl-output');
  const order = document.getElementById('sl-order');
  const ci = document.getElementById('sl-ci');
  const statusEl = document.getElementById('sl-status');

  function run() {
    const lines = inp.value.split('\n');
    lines.sort((a, b) => {
      let x = a, y = b;
      if (ci.checked) { x = x.toLowerCase(); y = y.toLowerCase(); }
      return x < y ? -1 : x > y ? 1 : 0;
    });
    if (order.value === 'desc') lines.reverse();
    out.value = lines.join('\n');
  }

  [inp, order, ci].forEach((el) => el.addEventListener('input', run));
  document.getElementById('sl-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  document.getElementById('sl-clear').addEventListener('click', () => {
    inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status';
  });
})();

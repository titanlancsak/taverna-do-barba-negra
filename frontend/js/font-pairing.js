/* Combinação de fontes — testa fonte de título + corpo (stacks do sistema). Client-side. */
(function () {
  const head = document.getElementById('fp-head');
  if (!head) return;
  const body = document.getElementById('fp-body');
  const css = document.getElementById('fp-css');
  const hEl = document.getElementById('fp-demo-h');
  const pEl = document.getElementById('fp-demo-p');

  const STACKS = {
    system: 'system-ui, -apple-system, sans-serif',
    georgia: 'Georgia, "Times New Roman", serif',
    helvetica: 'Helvetica, Arial, sans-serif',
    courier: '"Courier New", monospace',
    palatino: '"Palatino Linotype", Palatino, serif',
    garamond: 'Garamond, "Times New Roman", serif',
    verdana: 'Verdana, Geneva, sans-serif',
    trebuchet: '"Trebuchet MS", sans-serif',
    tahoma: 'Tahoma, Geneva, sans-serif',
    baskerville: 'Baskerville, "Times New Roman", serif',
  };

  function run() {
    const hf = STACKS[head.value], bf = STACKS[body.value];
    hEl.style.fontFamily = hf; pEl.style.fontFamily = bf;
    css.value = `h1, h2, h3 {\n  font-family: ${hf};\n}\nbody {\n  font-family: ${bf};\n}`;
  }
  [head, body].forEach((e) => e.addEventListener('input', run));
  document.getElementById('fp-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => {
      const s = document.getElementById('fp-status');
      s.className = 'tool-status'; s.textContent = 'コピーしました';
    });
  });
  run();
})();

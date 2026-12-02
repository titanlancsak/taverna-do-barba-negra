/* Hash de arquivo (SHA-1/256/384/512) via Web Crypto. Client-side. */
(function () {
  const file = document.getElementById('fh-file');
  if (!file) return;

  const algo = document.getElementById('fh-algo');
  const out = document.getElementById('fh-output');
  const statusEl = document.getElementById('fh-status');

  let buffer = null;

  async function compute() {
    if (!buffer) return;
    const digest = await crypto.subtle.digest(algo.value, buffer);
    out.value = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
    statusEl.className = 'tool-status'; statusEl.textContent = '';
  }

  file.addEventListener('change', async () => {
    const f = file.files && file.files[0];
    if (!f) return;
    buffer = await f.arrayBuffer();
    compute();
  });
  algo.addEventListener('change', compute);

  document.getElementById('fh-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました';
    });
  });
})();

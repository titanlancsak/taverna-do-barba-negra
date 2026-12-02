/* Hash generator (SHA-1/256/384/512) via Web Crypto — client-side. */
(function () {
  const input = document.getElementById('hash-input');
  if (!input) return;

  const algo = document.getElementById('hash-algo');
  const output = document.getElementById('hash-output');
  const status = document.getElementById('status-message');

  async function compute() {
    const data = new TextEncoder().encode(input.value);
    const buf = await crypto.subtle.digest(algo.value, data);
    output.value = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  document.getElementById('hash-compute').addEventListener('click', () => {
    compute().catch(() => { output.value = ''; });
  });

  document.getElementById('hash-copy').addEventListener('click', () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      status.textContent = 'コピーしました';
      setTimeout(() => { status.textContent = ''; }, 1500);
    });
  });
})();

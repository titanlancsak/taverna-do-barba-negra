/* UUID v4 generator — client-side (crypto.randomUUID com fallback). */
(function () {
  const form = document.getElementById('uuid-form');
  if (!form) return;

  const count = document.getElementById('uuid-count');
  const output = document.getElementById('uuid-output');
  const status = document.getElementById('status-message');

  function uuidv4() {
    if (crypto.randomUUID) return crypto.randomUUID();
    // Fallback via getRandomValues.
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = [...b].map((x) => x.toString(16).padStart(2, '0'));
    return `${h[0]}${h[1]}${h[2]}${h[3]}-${h[4]}${h[5]}-${h[6]}${h[7]}-${h[8]}${h[9]}-${h[10]}${h[11]}${h[12]}${h[13]}${h[14]}${h[15]}`;
  }

  function generate() {
    const n = Math.min(100, Math.max(1, Number(count.value) || 1));
    const list = [];
    for (let i = 0; i < n; i++) list.push(uuidv4());
    output.value = list.join('\n');
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); generate(); });

  document.getElementById('uuid-copy').addEventListener('click', () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      status.textContent = 'コピーしました';
      setTimeout(() => { status.textContent = ''; }, 1500);
    });
  });

  generate();
})();

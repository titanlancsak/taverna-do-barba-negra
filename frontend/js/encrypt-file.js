/* Encriptar arquivo — AES-256-GCM com senha. Gera .enc. Client-side. */
(function () {
  const file = document.getElementById('ef-file');
  if (!file) return;
  const pass = document.getElementById('ef-pass');
  const run = document.getElementById('ef-run');
  const status = document.getElementById('ef-status');

  async function deriveKey(p, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  }
  file.addEventListener('change', () => { run.disabled = !(file.files && file.files[0]); status.textContent = ''; });
  run.addEventListener('click', async () => {
    const f = file.files && file.files[0]; const p = pass.value;
    if (!f || !p) { status.textContent = ''; return; }
    status.textContent = '…'; run.classList.add('is-busy');
    try {
      const nameBytes = new TextEncoder().encode(f.name);
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(p, salt);
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, await f.arrayBuffer()));
      const magic = new TextEncoder().encode('TVE1');
      const out = new Uint8Array(4 + 2 + nameBytes.length + 16 + 12 + ct.length);
      let o = 0; out.set(magic, o); o += 4;
      out[o] = (nameBytes.length >> 8) & 0xff; out[o + 1] = nameBytes.length & 0xff; o += 2;
      out.set(nameBytes, o); o += nameBytes.length;
      out.set(salt, o); o += 16; out.set(iv, o); o += 12; out.set(ct, o);
      const blob = new Blob([out], { type: 'application/octet-stream' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = f.name + '.enc'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = '暗号化に失敗しました'; }
    run.classList.remove('is-busy');
  });
})();

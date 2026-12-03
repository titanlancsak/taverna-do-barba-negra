/* Decriptar arquivo — abre um .enc feito com Encrypt File. Client-side. */
(function () {
  const file = document.getElementById('df-file');
  if (!file) return;
  const pass = document.getElementById('df-pass');
  const run = document.getElementById('df-run');
  const status = document.getElementById('df-status');

  async function deriveKey(p, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  }
  file.addEventListener('change', () => { run.disabled = !(file.files && file.files[0]); status.textContent = ''; });
  run.addEventListener('click', async () => {
    const f = file.files && file.files[0]; const p = pass.value;
    if (!f || !p) return;
    status.textContent = '…'; run.classList.add('is-busy');
    try {
      const buf = new Uint8Array(await f.arrayBuffer());
      const magic = new TextDecoder().decode(buf.slice(0, 4));
      if (magic !== 'TVE1') { status.textContent = '対応していないファイルです'; return; }
      const nameLen = (buf[4] << 8) | buf[5];
      let o = 6;
      const name = new TextDecoder().decode(buf.slice(o, o + nameLen)); o += nameLen;
      const salt = buf.slice(o, o + 16); o += 16;
      const iv = buf.slice(o, o + 12); o += 12;
      const ct = buf.slice(o);
      const key = await deriveKey(p, salt);
      const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
      const blob = new Blob([pt], { type: 'application/octet-stream' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = name || 'decrypted'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = '復号に失敗しました（パスワードを確認）'; }
    finally { run.classList.remove('is-busy'); }
  });
})();

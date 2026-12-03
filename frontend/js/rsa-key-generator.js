/* RSA key generator — 2048–4096 bits, PEM (SPKI / PKCS#8). Web Crypto. */
(function () {
  const sizeEl = document.getElementById('rk-size');
  if (!sizeEl) return;
  const gen = document.getElementById('rk-gen');
  const pub = document.getElementById('rk-pub');
  const priv = document.getElementById('rk-priv');
  const status = document.getElementById('rk-status');

  gen.addEventListener('click', async () => {
    const bits = parseInt(sizeEl.value, 10) || 2048;
    status.textContent = '…'; gen.classList.add('is-busy');
    try {
      const kp = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
      const spki = new Uint8Array(await crypto.subtle.exportKey('spki', kp.publicKey));
      const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', kp.privateKey));
      pub.value = KEYENC.derToPem(spki, 'PUBLIC KEY');
      priv.value = KEYENC.derToPem(pkcs8, 'PRIVATE KEY');
      status.textContent = '';
    } catch (e) { status.textContent = '生成に失敗しました'; }
    gen.classList.remove('is-busy');
  });
  document.getElementById('rk-copy-pub').addEventListener('click', () => navigator.clipboard.writeText(pub.value || '').then(() => { status.textContent = 'コピーしました'; }));
  document.getElementById('rk-copy-priv').addEventListener('click', () => navigator.clipboard.writeText(priv.value || '').then(() => { status.textContent = 'コピーしました'; }));
})();

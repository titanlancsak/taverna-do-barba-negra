/* SSH key generator — id_ed25519 / id_rsa prontos para ~/.ssh. Web Crypto. */
(function () {
  const algEl = document.getElementById('sk-alg');
  if (!algEl) return;
  const commentEl = document.getElementById('sk-comment');
  const gen = document.getElementById('sk-gen');
  const pub = document.getElementById('sk-pub');
  const priv = document.getElementById('sk-priv');
  const status = document.getElementById('sk-status');

  gen.addEventListener('click', async () => {
    const a = algEl.value;
    const comment = commentEl.value.trim() || 'user@blackbeard';
    status.textContent = '…'; gen.classList.add('is-busy');
    try {
      if (a === 'ed25519') {
        const kp = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
        const rawPub = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey));
        const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', kp.privateKey));
        const seed = pkcs8.slice(-32);
        pub.value = KEYENC.ed25519Public(rawPub, comment);
        priv.value = KEYENC.ed25519Private(rawPub, seed, comment);
      } else {
        const kp = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
        const jpub = await crypto.subtle.exportKey('jwk', kp.publicKey);
        const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', kp.privateKey));
        pub.value = KEYENC.rsaPublicFromJwk(jpub, comment);
        priv.value = KEYENC.derToPem(pkcs8, 'PRIVATE KEY');
      }
      status.textContent = '';
    } catch (e) { status.textContent = '生成に失敗しました'; }
    gen.classList.remove('is-busy');
  });
  document.getElementById('sk-copy-pub').addEventListener('click', () => navigator.clipboard.writeText(pub.value || '').then(() => { status.textContent = 'コピーしました'; }));
  document.getElementById('sk-copy-priv').addEventListener('click', () => navigator.clipboard.writeText(priv.value || '').then(() => { status.textContent = 'コピーしました'; }));
})();

/* GIF maker — GIF animado a partir de uma sequência de imagens. Usa gif.js. */
(function () {
  const file = document.getElementById('gm-file');
  if (!file) return;
  const run = document.getElementById('gm-run');
  const status = document.getElementById('gm-status');
  const preview = document.getElementById('gm-preview');
  const delay = document.getElementById('gm-delay');
  const delayV = document.getElementById('gm-delay-val');

  function loadAll(files) {
    return Promise.all(files.map((f) => new Promise((res) => {
      const u = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); res(im); }; im.src = u;
    })));
  }
  delay.addEventListener('input', () => { delayV.textContent = delay.value + 'ms'; });
  file.addEventListener('change', () => { run.disabled = !(file.files && file.files.length >= 2); status.textContent = ''; });
  run.addEventListener('click', async () => {
    const files = Array.from(file.files || []); if (files.length < 2) return;
    if (typeof GIF === 'undefined') { status.textContent = 'ライブラリを読み込めません'; return; }
    status.textContent = '…';
    const imgs = await loadAll(files);
    const W = imgs[0].naturalWidth, H = imgs[0].naturalHeight;
    const gif = new GIF({ workers: 2, quality: 10, width: W, height: H, workerScript: '../js/vendor/gif.worker.js' });
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const d = Math.max(20, parseInt(delay.value, 10) || 200);
    imgs.forEach((im) => {
      x.clearRect(0, 0, W, H);
      const s = Math.min(W / im.naturalWidth, H / im.naturalHeight);
      const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
      x.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
      gif.addFrame(x, { copy: true, delay: d });
    });
    gif.on('finished', (blob) => {
      const u = URL.createObjectURL(blob);
      preview.src = u; preview.hidden = false;
      const a = document.createElement('a'); a.href = u; a.download = 'animation.gif'; a.click();
      status.textContent = imgs.length + ' / ' + imgs.length;
      run.classList.remove('is-busy');
    });
    run.classList.add('is-busy');
    gif.render();
  });
})();

/* Preview de fonte — carrega um arquivo de fonte local e mostra um specimen. Client-side. */
(function () {
  const file = document.getElementById('fo-file');
  if (!file) return;
  const txt = document.getElementById('fo-text');
  const box = document.getElementById('fo-preview');
  const statusEl = document.getElementById('fo-status');
  let loaded = false;

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const ff = new FontFace('uploadedPreview', reader.result);
        await ff.load();
        document.fonts.add(ff);
        loaded = true;
        statusEl.className = 'tool-status'; statusEl.textContent = f.name;
        render();
      } catch (e) {
        statusEl.className = 'tool-status error'; statusEl.textContent = 'フォントを読み込めません';
      }
    };
    reader.readAsArrayBuffer(f);
  });

  function render() {
    const t = txt.value || 'The quick brown fox 0123';
    box.innerHTML = '';
    [48, 32, 24, 18, 14].forEach((sz) => {
      const d = document.createElement('div');
      d.textContent = `${sz}px · ${t}`;
      d.style.cssText = `font-family:${loaded ? 'uploadedPreview' : 'inherit'};font-size:${sz}px;margin:8px 0;line-height:1.3;`;
      box.appendChild(d);
    });
  }
  txt.addEventListener('input', render);
  render();
})();

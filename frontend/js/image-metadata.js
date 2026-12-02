/* Informações da imagem — dimensões, formato, tamanho, proporção. Client-side. */
(function () {
  const file = document.getElementById('im-file');
  if (!file) return;

  const preview = document.getElementById('im-preview');
  const info = document.getElementById('im-info');

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function human(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  function row(label, value) {
    return `<div class="kv-row"><span class="kv-label">${label}</span><span class="kv-val">${value}</span></div>`;
  }

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      const g = gcd(img.naturalWidth, img.naturalHeight) || 1;
      preview.innerHTML = `<img src="${url}" alt="preview">`;
      info.innerHTML =
        row('寸法', `${img.naturalWidth} × ${img.naturalHeight} px`) +
        row('比率', `${img.naturalWidth / g} : ${img.naturalHeight / g}`) +
        row('形式', f.type || '—') +
        row('サイズ', human(f.size));
      // Os rótulos (japonês) são traduzidos automaticamente pelo
      // MutationObserver do i18n ao serem inseridos no DOM.
    };
    img.src = url;
  });
})();
